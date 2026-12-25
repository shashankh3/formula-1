import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface GameState {
  xp: number;
  gems: number;
  dojoBest: number;
  levelBests: Record<string, number>;
  pinnedCardIds: string[];
}

export interface GameMetaState {
  dojoBest: number;
  levelBests: Record<string, number>;
  pinnedCardIds: string[];
}

export interface GameActions {
  addXP: (amount: number) => void;
  setDojoBest: (v: number) => void;
  setLevelBest: (levelId: string, v: number) => void;
  togglePinCard: (cardId: string) => void;
  hydrateSyncedMeta: (meta: { pinnedCardIds?: string[]; levelBests?: Record<string, number> }) => void;
  resetAll: () => void;
  getSnapshot: () => GameState;
}

const DEFAULT_STATE: GameState = {
  xp: 0,
  gems: 0,
  dojoBest: 0,
  levelBests: {},
  pinnedCardIds: [],
};

const STORAGE_KEY = 'quantflow_game_state_v1';
const SAVE_DEBOUNCE_MS = 400;

const GameStateContext = createContext<GameState | null>(null);
const GameMetaContext = createContext<GameMetaState | null>(null);
const GameActionsContext = createContext<GameActions | null>(null);

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<GameState>(DEFAULT_STATE);
  const [loaded, setLoaded] = useState(false);
  const stateRef = useRef<GameState>(DEFAULT_STATE);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dirtyRef = useRef(false);

  stateRef.current = state;

  const flushPersist = useCallback(() => {
    if (saveTimerRef.current) {
      clearTimeout(saveTimerRef.current);
      saveTimerRef.current = null;
    }
    if (!dirtyRef.current) return;
    dirtyRef.current = false;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(stateRef.current)).catch(() => {});
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw && active) {
          const parsed = JSON.parse(raw);
          setState({
            xp: typeof parsed.xp === 'number' ? parsed.xp : DEFAULT_STATE.xp,
            gems: typeof parsed.gems === 'number' ? parsed.gems : DEFAULT_STATE.gems,
            dojoBest: typeof parsed.dojoBest === 'number' ? parsed.dojoBest : DEFAULT_STATE.dojoBest,
            levelBests: parsed.levelBests && typeof parsed.levelBests === 'object' ? parsed.levelBests : {},
            pinnedCardIds: Array.isArray(parsed.pinnedCardIds) ? parsed.pinnedCardIds : [],
          });
        }
      } catch {
        // keep defaults
      } finally {
        if (active) setLoaded(true);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!loaded) return;
    dirtyRef.current = true;
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      saveTimerRef.current = null;
      dirtyRef.current = false;
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(stateRef.current)).catch(() => {});
    }, SAVE_DEBOUNCE_MS);
  }, [state, loaded]);

  useEffect(() => {
    const sub = AppState.addEventListener('change', (nextState: AppStateStatus) => {
      if (nextState !== 'active') {
        flushPersist();
      }
    });
    return () => {
      sub.remove();
      flushPersist();
    };
  }, [flushPersist]);

  const addXP = useCallback((amount: number) => {
    const deltaXp = Math.round(amount);
    if (deltaXp === 0) return;
    const deltaGems = deltaXp > 0 ? Math.floor(deltaXp / 10) : Math.ceil(deltaXp / 10);
    setState((s) => ({
      ...s,
      xp: Math.max(0, s.xp + deltaXp),
      gems: Math.max(0, s.gems + deltaGems),
    }));
  }, []);

  const setDojoBest = useCallback((v: number) => {
    setState((s) => {
      const next = Math.max(Number.isFinite(s.dojoBest) ? s.dojoBest : 0, v);
      if (next === s.dojoBest) return s;
      return {
        ...s,
        dojoBest: next,
      };
    });
  }, []);

  const setLevelBest = useCallback((levelId: string, v: number) => {
    setState((s) => {
      const prevLevelBest = Number.isFinite(s.levelBests[levelId]) ? s.levelBests[levelId] : 0;
      const prevGlobalBest = Number.isFinite(s.dojoBest) ? s.dojoBest : 0;
      if (v <= prevLevelBest && v <= prevGlobalBest) return s;
      return {
        ...s,
        dojoBest: Math.max(prevGlobalBest, v),
        levelBests: {
          ...s.levelBests,
          [levelId]: Math.max(prevLevelBest, v),
        },
      };
    });
  }, []);

  const togglePinCard = useCallback((cardId: string) => {
    setState((s) => {
      const exists = s.pinnedCardIds.includes(cardId);
      return {
        ...s,
        pinnedCardIds: exists
          ? s.pinnedCardIds.filter((id) => id !== cardId)
          : [...s.pinnedCardIds, cardId],
      };
    });
  }, []);

  const hydrateSyncedMeta = useCallback(
    (meta: { pinnedCardIds?: string[]; levelBests?: Record<string, number> }) => {
      setState((s) => {
        const nextPins = Array.isArray(meta.pinnedCardIds)
          ? Array.from(new Set(meta.pinnedCardIds))
          : s.pinnedCardIds;
        const nextBests = { ...s.levelBests };
        let bestsChanged = false;
        if (meta.levelBests && typeof meta.levelBests === 'object') {
          for (const [k, v] of Object.entries(meta.levelBests)) {
            if (typeof v === 'number' && Number.isFinite(v) && v > (nextBests[k] ?? 0)) {
              nextBests[k] = v;
              bestsChanged = true;
            }
          }
        }
        const pinsChanged = JSON.stringify(nextPins) !== JSON.stringify(s.pinnedCardIds);
        if (!pinsChanged && !bestsChanged) return s;
        const nextGlobalBest = Math.max(
          s.dojoBest,
          ...Object.values(nextBests).filter((n) => Number.isFinite(n))
        );
        return {
          ...s,
          pinnedCardIds: nextPins,
          levelBests: nextBests,
          dojoBest: Number.isFinite(nextGlobalBest) ? nextGlobalBest : s.dojoBest,
        };
      });
    },
    []
  );

  const resetAll = useCallback(() => setState(DEFAULT_STATE), []);
  const getSnapshot = useCallback(() => stateRef.current, []);

  const meta = useMemo<GameMetaState>(
    () => ({
      dojoBest: state.dojoBest,
      levelBests: state.levelBests,
      pinnedCardIds: state.pinnedCardIds,
    }),
    [state.dojoBest, state.levelBests, state.pinnedCardIds]
  );

  const actions = useMemo<GameActions>(
    () => ({
      addXP,
      setDojoBest,
      setLevelBest,
      togglePinCard,
      hydrateSyncedMeta,
      resetAll,
      getSnapshot,
    }),
    [addXP, setDojoBest, setLevelBest, togglePinCard, hydrateSyncedMeta, resetAll, getSnapshot]
  );

  return (
    <GameActionsContext.Provider value={actions}>
      <GameMetaContext.Provider value={meta}>
        <GameStateContext.Provider value={state}>{children}</GameStateContext.Provider>
      </GameMetaContext.Provider>
    </GameActionsContext.Provider>
  );
}

/** Subscribe to game state + actions (re-renders when state changes). */
export function useGame(): GameState & GameActions {
  const state = useContext(GameStateContext);
  const actions = useContext(GameActionsContext);
  if (!state || !actions) throw new Error('useGame must be used inside GameProvider');
  return useMemo(() => ({ ...state, ...actions }), [state, actions]);
}

/** Subscribe only to pins and personal bests (never re-renders on XP/gem changes). */
export function useGameMeta(): GameMetaState {
  const meta = useContext(GameMetaContext);
  if (!meta) throw new Error('useGameMeta must be used inside GameProvider');
  return meta;
}

/** Subscribe only to stable dispatchers (never triggers re-renders on XP/state updates). */
export function useGameActions(): GameActions {
  const actions = useContext(GameActionsContext);
  if (!actions) throw new Error('useGameActions must be used inside GameProvider');
  return actions;
}
