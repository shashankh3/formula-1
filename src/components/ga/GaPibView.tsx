import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import {
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Lightbulb,
  Search,
  X,
} from 'lucide-react-native';
import {
  GA_PIB_CATEGORIES,
  GA_PIB_DEFAULT_MONTH_ID,
  GA_PIB_TOTAL_VERIFIED_ITEMS,
  GA_PIB_TOTAL_WATCH_ITEMS,
} from '../../../shared/gaData';
import {
  GaLang,
  getGaPibById,
  getGaPibMonths,
  getGaUi,
  getGaVerifiedAsOfLabel,
  getPibCategoryLabel,
} from '../../../shared/gaHindi';
import { expandGaAbbreviations } from '../../../shared/gaAbbreviations';
import type {
  GaPibCategory,
  GaPibItem,
  GaPibMonth,
  GaPibWatchItem,
} from '../../../shared/gaTypes';
import { Colors, Radii } from '../../theme/colors';

interface Props {
  lang?: GaLang;
}

export default function GaPibView({ lang = 'en' }: Props) {
  const isHi = lang === 'hi';
  const ui = getGaUi(lang);
  const pibMonths = useMemo(() => getGaPibMonths(lang), [lang]);
  const pibById = useMemo(() => getGaPibById(lang), [lang]);
  const verifiedAsOfLabel = getGaVerifiedAsOfLabel(lang);
  const maybeEx = (t: string, opts?: { seen?: Set<string> }) =>
    isHi ? t : expandGaAbbreviations(t, opts);

  const [monthId, setMonthId] = useState<string>(GA_PIB_DEFAULT_MONTH_ID);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<GaPibCategory | 'All'>('All');
  const [mask, setMask] = useState(false);
  const [revealed, setRevealed] = useState<Set<string>>(new Set());
  const [open, setOpen] = useState<Set<string>>(new Set());

  const selectedMonth = pibById[monthId] ?? pibMonths[0];
  const queryActive = query.trim().length > 0;

  const availableCats = useMemo<GaPibCategory[]>(() => {
    if (queryActive) return GA_PIB_CATEGORIES;
    return Array.from(new Set((selectedMonth.items ?? []).map((i) => i.category)));
  }, [queryActive, selectedMonth]);

  const effectiveCategory: GaPibCategory | 'All' =
    category === 'All' || availableCats.includes(category) ? category : 'All';

  useEffect(() => {
    if (!queryActive && category !== 'All' && !availableCats.includes(category)) {
      setCategory('All');
    }
  }, [queryActive, category, availableCats]);

  const filteredItems = useMemo<{ month: GaPibMonth; item: GaPibItem }[]>(() => {
    const q = query.trim().toLowerCase();
    const enMonths = getGaPibMonths('en');
    if (q) {
      const out: { month: GaPibMonth; item: GaPibItem }[] = [];
      for (let mi = 0; mi < pibMonths.length; mi++) {
        const m = pibMonths[mi];
        const enM = enMonths[mi];
        for (let ii = 0; ii < m.items.length; ii++) {
          const item = m.items[ii];
          const enItem = enM?.items[ii];
          if (effectiveCategory !== 'All' && item.category !== effectiveCategory) continue;
          const hay = [
            item.title,
            item.headline,
            item.ministry,
            item.category,
            item.examAngle,
            item.trap ?? '',
            ...item.keyPoints,
            ...(enItem
              ? [
                  enItem.title,
                  enItem.headline,
                  enItem.ministry,
                  enItem.examAngle,
                  enItem.trap ?? '',
                  ...enItem.keyPoints,
                ]
              : []),
          ]
            .join(' ')
            .toLowerCase();
          if (hay.includes(q)) out.push({ month: m, item });
        }
      }
      return out;
    }
    return (selectedMonth.items ?? [])
      .filter((item) => effectiveCategory === 'All' || item.category === effectiveCategory)
      .map((item) => ({ month: selectedMonth, item }));
  }, [pibMonths, query, effectiveCategory, selectedMonth]);

  const filteredWatch = useMemo<{ month: GaPibMonth; watch: GaPibWatchItem }[]>(() => {
    const q = query.trim().toLowerCase();
    const enMonths = getGaPibMonths('en');
    const out: { month: GaPibMonth; watch: GaPibWatchItem }[] = [];
    for (let mi = 0; mi < pibMonths.length; mi++) {
      const m = pibMonths[mi];
      const enM = enMonths[mi];
      if (!q && m.id !== selectedMonth.id) continue;
      const wList = m.watchlist ?? [];
      for (let wi = 0; wi < wList.length; wi++) {
        const w = wList[wi];
        const enW = enM?.watchlist?.[wi];
        if (q) {
          const hay = [
            w.title,
            w.stream,
            w.whyItMatters,
            w.watchFor,
            w.examNote ?? '',
            w.expectedWindow,
            ...(enW
              ? [enW.title, enW.stream, enW.whyItMatters, enW.watchFor, enW.examNote ?? '']
              : []),
          ]
            .join(' ')
            .toLowerCase();
          if (!hay.includes(q)) continue;
        }
        out.push({ month: m, watch: w });
      }
    }
    return out;
  }, [pibMonths, query, effectiveCategory, selectedMonth]);

  const totalMatches = filteredItems.length + filteredWatch.length;

  const toggleReveal = (id: string) => {
    Haptics.selectionAsync().catch(() => {});
    setRevealed((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleOpen = (id: string) => {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const pickMonth = (id: string) => {
    Haptics.selectionAsync().catch(() => {});
    setMonthId(id);
    setQuery('');
    setCategory('All');
    setRevealed(new Set());
    setOpen(new Set());
  };

  const renderWatchCard = (month: GaPibMonth, w: GaPibWatchItem, showMonth: boolean) => {
    const hidden = mask && !revealed.has(w.id);
    const seen = new Set<string>();
    const ex = (t: string) => maybeEx(t, { seen });
    return (
      <View key={w.id} style={styles.watchCard}>
        <View style={styles.watchMeta}>
          <View style={styles.watchBadge}>
            <Text style={styles.watchBadgeTxt}>
              {showMonth
                ? `${isHi ? 'वॉचलिस्ट' : 'WATCHLIST'} · ${month.shortLabel}`
                : ui.labels.watchlistNoFacts}
            </Text>
          </View>
          <Text style={styles.watchWindow}>{ex(w.expectedWindow)}</Text>
        </View>
        <Text style={styles.watchTitle}>{ex(w.title)}</Text>
        <Text style={styles.watchStream}>{ex(w.stream)}</Text>
        {hidden ? (
          <Pressable onPress={() => toggleReveal(w.id)} style={styles.maskCardBtn}>
            <EyeOff size={14} color={Colors.reserveGoldBright} />
            <Text style={styles.maskCardTxt}>{ui.actions.tapToRevealWatch}</Text>
          </Pressable>
        ) : (
          <>
            <Text style={styles.watchBody}>
              <Text style={styles.watchLabel}>{ui.labels.whyMattersInline} </Text>
              {ex(w.whyItMatters)}
            </Text>
            <Text style={styles.watchBody}>
              <Text style={styles.watchLabel}>{ui.labels.watchFor} </Text>
              {ex(w.watchFor)}
            </Text>
            {w.examNote ? (
              <View style={styles.watchNote}>
                <Lightbulb size={13} color="#92400E" />
                <Text style={styles.watchNoteTxt}>{ex(w.examNote)}</Text>
              </View>
            ) : null}
          </>
        )}
      </View>
    );
  };

  const renderItemCard = (month: GaPibMonth, item: GaPibItem, showMonth: boolean) => {
    const isOpen = open.has(item.id);
    const hidden = mask && !revealed.has(item.id);
    const seen = new Set<string>();
    const ex = (t: string) => maybeEx(t, { seen });
    return (
      <View key={item.id} style={[styles.itemCard, isOpen && styles.itemCardOpen]}>
        <Pressable onPress={() => toggleOpen(item.id)} style={styles.itemHead}>
          <View style={styles.itemMetaRow}>
            <View style={styles.datePill}>
              <Text style={styles.datePillTxt}>{item.dateLabel}</Text>
            </View>
            <View style={styles.catBadge}>
              <Text style={styles.catBadgeTxt}>{getPibCategoryLabel(item.category, lang)}</Text>
            </View>
            {showMonth ? (
              <View style={styles.monthMiniBadge}>
                <Text style={styles.monthMiniBadgeTxt}>{month.shortLabel}</Text>
              </View>
            ) : null}
          </View>
          <Text style={styles.itemMinistry}>{ex(item.ministry)}</Text>
          <View style={styles.itemTitleRow}>
            <Text style={styles.itemTitle}>{ex(item.title)}</Text>
            {isOpen ? (
              <ChevronUp size={16} color={Colors.slateDim} />
            ) : (
              <ChevronDown size={16} color={Colors.slateDim} />
            )}
          </View>
        </Pressable>
        {isOpen ? (
          <View style={styles.itemBody}>
            {hidden ? (
              <Pressable onPress={() => toggleReveal(item.id)} style={styles.maskCardBtn}>
                <EyeOff size={14} color={Colors.reserveGoldBright} />
                <Text style={styles.maskCardTxt}>{ui.actions.tapToRevealAll}</Text>
              </Pressable>
            ) : (
              <>
                <Text style={styles.itemHeadline}>{ex(item.headline)}</Text>
                <View style={styles.pointsList}>
                  {item.keyPoints.map((pt, i) => (
                    <View key={i} style={styles.pointRow}>
                      <View style={styles.pointDot} />
                      <Text style={styles.pointTxt}>{ex(pt)}</Text>
                    </View>
                  ))}
                </View>
                <View style={styles.angleBox}>
                  <Text style={styles.angleLabel}>{ui.labels.examAngle}</Text>
                  <Text style={styles.angleTxt}>{ex(item.examAngle)}</Text>
                </View>
                {item.trap ? (
                  <View style={styles.trapBox}>
                    <AlertTriangle size={13} color="#92400E" />
                    <Text style={styles.trapTxt}>
                      <Text style={styles.trapLabel}>{ui.labels.examTrap} </Text>
                      {ex(item.trap)}
                    </Text>
                  </View>
                ) : null}
                <Text style={styles.itemSource}>
                  {item.sourceLabel ?? month.sourceLabel} · {isHi ? verifiedAsOfLabel : month.verifiedAsOf}
                </Text>
              </>
            )}
          </View>
        ) : null}
      </View>
    );
  };

  return (
    <View style={styles.wrap}>
      {/* Banner */}
      <View style={styles.banner}>
        <Text style={styles.bannerTag}>{ui.labels.pibBannerTag}</Text>
        <Text style={styles.bannerTitle}>{ui.labels.pibBannerTitle}</Text>
        <Text style={styles.bannerSub}>
          {isHi
            ? `जुलाई–दिसम्बर 2026 की ${GA_PIB_TOTAL_VERIFIED_ITEMS} सत्यापित विज्ञप्तियाँ + ${GA_PIB_TOTAL_WATCH_ITEMS}-श्रेणी जनवरी 2027 वॉचलिस्ट। सत्यापित: ${verifiedAsOfLabel}।`
            : `${GA_PIB_TOTAL_VERIFIED_ITEMS} verified releases across Jul–Dec 2026 + ${GA_PIB_TOTAL_WATCH_ITEMS}-stream Jan 2027 watchlist. Verified through ${verifiedAsOfLabel}.`}
        </Text>
        <View style={styles.bannerStats}>
          <View style={styles.bannerStat}>
            <Text style={styles.bannerStatVal}>{GA_PIB_TOTAL_VERIFIED_ITEMS}</Text>
            <Text style={styles.bannerStatLbl}>{ui.stats.verified}</Text>
          </View>
          <View style={styles.bannerStatDiv} />
          <View style={styles.bannerStat}>
            <Text style={styles.bannerStatVal}>{GA_PIB_TOTAL_WATCH_ITEMS}</Text>
            <Text style={styles.bannerStatLbl}>{ui.stats.janWatch}</Text>
          </View>
          <View style={styles.bannerStatDiv} />
          <View style={styles.bannerStat}>
            <Text style={styles.bannerStatVal}>{pibMonths.length}</Text>
            <Text style={styles.bannerStatLbl}>{ui.stats.months}</Text>
          </View>
        </View>
      </View>

      {/* Month chips */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.monthRow}
      >
        {pibMonths.map((m) => {
          const active = !queryActive && monthId === m.id;
          return (
            <Pressable
              key={m.id}
              onPress={() => pickMonth(m.id)}
              style={[
                styles.monthChip,
                active && styles.monthChipActive,
                !active && m.status === 'watchlist' && styles.monthChipPending,
              ]}
            >
              <Text style={[styles.monthChipTitle, active && styles.monthChipTitleActive]}>
                {m.shortLabel}
              </Text>
              <Text style={[styles.monthChipSub, active && styles.monthChipSubActive]}>
                {m.status === 'verified'
                  ? `${m.items.length} ${ui.labels.releasesWord}`
                  : `${m.watchlist?.length ?? 0} ${ui.labels.watchWord}`}
              </Text>
              <View
                style={[
                  styles.monthStatus,
                  m.status === 'verified'
                    ? styles.monthStatusVerified
                    : styles.monthStatusPending,
                ]}
              >
                <Text
                  style={[
                    styles.monthStatusTxt,
                    m.status === 'verified'
                      ? styles.monthStatusTxtVerified
                      : styles.monthStatusTxtPending,
                  ]}
                >
                  {m.status === 'verified' ? ui.labels.verifiedLabel : ui.labels.pendingLabel}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </ScrollView>

      {/* Search + mask */}
      <View style={styles.toolRow}>
        <View style={styles.searchBox}>
          <Search size={15} color={Colors.slateDim} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder={ui.labels.searchPib}
            placeholderTextColor={Colors.slateDim}
            style={styles.searchInput}
          />
          {query ? (
            <Pressable onPress={() => setQuery('')}>
              <X size={15} color={Colors.slateDim} />
            </Pressable>
          ) : null}
        </View>
        <Pressable
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
            setMask((v) => !v);
            setRevealed(new Set());
          }}
          style={[styles.maskBtn, mask && styles.maskBtnActive]}
        >
          {mask ? (
            <EyeOff size={15} color="#FFFFFF" />
          ) : (
            <Eye size={15} color={Colors.navyDeep} />
          )}
          <Text style={[styles.maskBtnTxt, mask && { color: '#FFFFFF' }]}>
            {mask ? ui.actions.masked : ui.actions.testMask}
          </Text>
        </Pressable>
      </View>

      {/* Category chips */}
      {availableCats.length > 0 ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.catRow}
        >
          {(['All', ...availableCats] as const).map((cat) => {
            const active = effectiveCategory === cat;
            return (
              <Pressable
                key={cat}
                onPress={() => setCategory(cat)}
                style={[styles.catChip, active && styles.catChipActive]}
              >
                <Text style={[styles.catChipTxt, active && styles.catChipTxtActive]}>
                  {getPibCategoryLabel(cat, lang)}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      ) : null}

      {/* Search summary or month summary */}
      {queryActive ? (
        <View style={styles.resultRow}>
          <Text style={styles.resultTxt}>
            <Text style={styles.resultStrong}>{totalMatches}</Text>{' '}
            {isHi
              ? `${ui.labels.matchWord} ${ui.labels.acrossAllPib} “${query.trim()}”`
              : `match${totalMatches === 1 ? '' : 'es'} across all PIB months for “${query.trim()}”`}
          </Text>
          <Pressable onPress={() => setQuery('')}>
            <Text style={styles.resultLink}>{ui.actions.monthlyView}</Text>
          </Pressable>
        </View>
      ) : (
        <View style={styles.monthHead}>
          <View style={styles.monthHeadTop}>
            <Text style={styles.monthHeadTitle}>{selectedMonth.label}</Text>
            <View
              style={[
                styles.headStatus,
                selectedMonth.status === 'verified'
                  ? styles.headStatusVerified
                  : styles.headStatusPending,
              ]}
            >
              <Text
                style={[
                  styles.headStatusTxt,
                  selectedMonth.status === 'verified'
                    ? styles.headStatusTxtVerified
                    : styles.headStatusTxtPending,
                ]}
              >
                {selectedMonth.status === 'verified'
                  ? ui.labels.verifiedReleases
                  : ui.labels.watchlistPending}
              </Text>
            </View>
          </View>
          <Text style={styles.monthHeadSummary}>
            {maybeEx(selectedMonth.summary)}
          </Text>
          <Text style={styles.monthHeadMeta}>
            {selectedMonth.windowLabel} · {maybeEx(selectedMonth.sourceLabel)} ·{' '}
            {selectedMonth.status === 'verified'
              ? `${ui.labels.verifiedLabel} ${isHi ? verifiedAsOfLabel : selectedMonth.verifiedAsOf}`
              : isHi ? verifiedAsOfLabel : selectedMonth.verifiedAsOf}
          </Text>
          {selectedMonth.items.length > 0 ? (
            <View style={styles.monthActions}>
              <Pressable
                onPress={() => setOpen(new Set(selectedMonth.items.map((it) => it.id)))}
                style={styles.monthActionBtn}
              >
                <Text style={styles.monthActionTxt}>{ui.actions.expandAll}</Text>
              </Pressable>
              <Pressable onPress={() => setOpen(new Set())} style={styles.monthActionBtn}>
                <Text style={styles.monthActionTxt}>{ui.actions.collapseAll}</Text>
              </Pressable>
            </View>
          ) : null}
        </View>
      )}

      {/* Watchlist for selected pending month */}
      {!queryActive && selectedMonth.status === 'watchlist'
        ? (selectedMonth.watchlist ?? []).map((w) => renderWatchCard(selectedMonth, w, false))
        : null}

      {/* Release cards */}
      {filteredItems.length > 0 ? (
        <View style={styles.list}>
          {filteredItems.map(({ month, item }) => renderItemCard(month, item, queryActive))}
        </View>
      ) : null}

      {/* Watchlist hits in search */}
      {queryActive && filteredWatch.length > 0 ? (
        <View style={styles.list}>
          {effectiveCategory !== 'All' ? (
            <Text style={styles.monthHeadMeta}>
              {ui.labels.uncatWatchNote} “{getPibCategoryLabel(effectiveCategory, lang)}”
            </Text>
          ) : null}
          {filteredWatch.map(({ month, watch }) => renderWatchCard(month, watch, true))}
        </View>
      ) : null}

      {totalMatches === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyTxt}>{ui.labels.emptyPib}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: 11,
  },
  banner: {
    backgroundColor: Colors.navyDeep,
    borderRadius: Radii.md,
    padding: 14,
    gap: 4,
  },
  bannerTag: {
    fontSize: 9.5,
    fontWeight: '900',
    letterSpacing: 0.6,
    color: Colors.reserveGoldBright,
  },
  bannerTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  bannerSub: {
    fontSize: 11.5,
    lineHeight: 16.5,
    color: '#CBD5E1',
  },
  bannerStats: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 10,
    paddingVertical: 8,
    marginTop: 6,
  },
  bannerStat: {
    flex: 1,
    alignItems: 'center',
  },
  bannerStatVal: {
    fontSize: 15,
    fontWeight: '900',
    color: Colors.reserveGoldBright,
    fontVariant: ['tabular-nums'],
  },
  bannerStatLbl: {
    fontSize: 9.5,
    fontWeight: '700',
    color: '#CBD5E1',
    marginTop: 1,
  },
  bannerStatDiv: {
    width: 1,
    height: 20,
    backgroundColor: 'rgba(255,255,255,0.16)',
  },
  monthRow: {
    gap: 8,
    paddingVertical: 2,
    paddingRight: 4,
  },
  monthChip: {
    width: 112,
    backgroundColor: Colors.slateSurface,
    borderRadius: Radii.sm,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    padding: 10,
    gap: 4,
  },
  monthChipActive: {
    backgroundColor: Colors.navyDeep,
    borderColor: Colors.navyDeep,
  },
  monthChipPending: {
    backgroundColor: Colors.reserveGoldLight,
    borderColor: Colors.reserveGoldBorder,
  },
  monthChipTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: Colors.navyDeep,
  },
  monthChipTitleActive: {
    color: '#FFFFFF',
  },
  monthChipSub: {
    fontSize: 10.5,
    fontWeight: '600',
    color: Colors.slateDim,
  },
  monthChipSubActive: {
    color: '#CBD5E1',
  },
  monthStatus: {
    alignSelf: 'flex-start',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: Radii.pill,
    marginTop: 2,
  },
  monthStatusVerified: {
    backgroundColor: Colors.emeraldLight,
  },
  monthStatusPending: {
    backgroundColor: Colors.reserveGoldLight,
  },
  monthStatusTxt: {
    fontSize: 8.5,
    fontWeight: '900',
    letterSpacing: 0.3,
  },
  monthStatusTxtVerified: {
    color: Colors.emerald,
  },
  monthStatusTxtPending: {
    color: '#92400E',
  },
  toolRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: Colors.slateSurface,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    paddingHorizontal: 10,
    height: 40,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: Colors.slateText,
  },
  maskBtn: {
    height: 40,
    paddingHorizontal: 11,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: Colors.navyBorder,
    backgroundColor: Colors.navyTint,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  maskBtnActive: {
    backgroundColor: Colors.navyDeep,
    borderColor: Colors.navyDeep,
  },
  maskBtnTxt: {
    fontSize: 12,
    fontWeight: '800',
    color: Colors.navyDeep,
  },
  catRow: {
    gap: 6,
    paddingVertical: 2,
  },
  catChip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
  },
  catChipActive: {
    backgroundColor: Colors.navyDeep,
    borderColor: Colors.navyDeep,
  },
  catChipTxt: {
    fontSize: 11.5,
    fontWeight: '700',
    color: Colors.slateMuted,
  },
  catChipTxtActive: {
    color: '#FFFFFF',
  },
  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  resultTxt: {
    flex: 1,
    fontSize: 12,
    color: Colors.slateMuted,
  },
  resultStrong: {
    fontWeight: '900',
    color: Colors.navyDeep,
  },
  resultLink: {
    fontSize: 11.5,
    fontWeight: '800',
    color: Colors.navyMid,
  },
  monthHead: {
    backgroundColor: Colors.slateSurface,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: Colors.navyBorder,
    padding: 12,
    gap: 6,
  },
  monthHeadTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    flexWrap: 'wrap',
  },
  monthHeadTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: Colors.navyDeep,
  },
  headStatus: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radii.pill,
  },
  headStatusVerified: {
    backgroundColor: Colors.emeraldLight,
  },
  headStatusPending: {
    backgroundColor: Colors.reserveGoldLight,
  },
  headStatusTxt: {
    fontSize: 9.5,
    fontWeight: '900',
    letterSpacing: 0.3,
  },
  headStatusTxtVerified: {
    color: Colors.emerald,
  },
  headStatusTxtPending: {
    color: '#92400E',
  },
  monthHeadSummary: {
    fontSize: 12,
    lineHeight: 17.5,
    color: Colors.slateMuted,
  },
  monthHeadMeta: {
    fontSize: 10.5,
    lineHeight: 15,
    color: Colors.slateDim,
  },
  monthActions: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 2,
  },
  monthActionBtn: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.pill,
    backgroundColor: Colors.navyTint,
    borderWidth: 1,
    borderColor: Colors.navyBorder,
  },
  monthActionTxt: {
    fontSize: 11,
    fontWeight: '800',
    color: Colors.navyDeep,
  },
  list: {
    gap: 8,
  },
  itemCard: {
    backgroundColor: Colors.slateSurface,
    borderRadius: Radii.sm,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    overflow: 'hidden',
  },
  itemCardOpen: {
    borderColor: Colors.navyBorder,
  },
  itemHead: {
    padding: 12,
    gap: 5,
  },
  itemMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
  },
  datePill: {
    backgroundColor: Colors.reserveGoldLight,
    borderWidth: 1,
    borderColor: Colors.reserveGoldBorder,
    borderRadius: Radii.pill,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  datePillTxt: {
    fontSize: 9.5,
    fontWeight: '800',
    color: '#92400E',
  },
  catBadge: {
    backgroundColor: Colors.navyTint,
    borderWidth: 1,
    borderColor: Colors.navyBorder,
    borderRadius: Radii.pill,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  catBadgeTxt: {
    fontSize: 9.5,
    fontWeight: '800',
    color: Colors.navyDeep,
  },
  monthMiniBadge: {
    backgroundColor: Colors.slateCanvas,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: Radii.pill,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  monthMiniBadgeTxt: {
    fontSize: 9.5,
    fontWeight: '800',
    color: Colors.slateMuted,
  },
  itemMinistry: {
    fontSize: 10.5,
    fontWeight: '600',
    color: Colors.slateDim,
  },
  itemTitleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  itemTitle: {
    flex: 1,
    fontSize: 14,
    fontWeight: '800',
    lineHeight: 19.5,
    color: Colors.slateText,
  },
  itemBody: {
    borderTopWidth: 1,
    borderTopColor: Colors.slateBorder,
    padding: 12,
    gap: 9,
    backgroundColor: '#FCFCFA',
  },
  itemHeadline: {
    fontSize: 12.5,
    lineHeight: 18.5,
    color: Colors.slateText,
  },
  pointsList: {
    gap: 6,
  },
  pointRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 7,
  },
  pointDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: Colors.navySoft,
    marginTop: 6,
  },
  pointTxt: {
    flex: 1,
    fontSize: 12,
    lineHeight: 17.5,
    color: Colors.slateMuted,
  },
  angleBox: {
    backgroundColor: Colors.navyTint,
    borderWidth: 1,
    borderColor: Colors.navyBorder,
    borderLeftWidth: 3.5,
    borderLeftColor: Colors.navyMid,
    borderRadius: 10,
    padding: 9,
    gap: 3,
  },
  angleLabel: {
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.5,
    color: Colors.navyMid,
  },
  angleTxt: {
    fontSize: 12,
    lineHeight: 17.5,
    color: Colors.slateText,
  },
  trapBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
    backgroundColor: Colors.reserveGoldLight,
    borderWidth: 1,
    borderColor: Colors.reserveGoldBorder,
    borderRadius: 9,
    padding: 8,
  },
  trapTxt: {
    flex: 1,
    fontSize: 11.5,
    lineHeight: 16.5,
    fontWeight: '600',
    color: '#92400E',
  },
  trapLabel: {
    fontWeight: '900',
  },
  itemSource: {
    fontSize: 10,
    color: Colors.slateDim,
  },
  maskCardBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: Colors.navyDeep,
    borderRadius: 9,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  maskCardTxt: {
    flex: 1,
    fontSize: 11.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  watchCard: {
    backgroundColor: Colors.slateSurface,
    borderRadius: Radii.sm,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    padding: 12,
    gap: 6,
  },
  watchMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
  },
  watchBadge: {
    backgroundColor: Colors.reserveGoldLight,
    borderWidth: 1,
    borderColor: Colors.reserveGoldBorder,
    borderRadius: Radii.pill,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  watchBadgeTxt: {
    fontSize: 8.5,
    fontWeight: '900',
    letterSpacing: 0.3,
    color: '#92400E',
  },
  watchWindow: {
    fontSize: 10.5,
    fontWeight: '700',
    color: Colors.slateDim,
  },
  watchTitle: {
    fontSize: 14,
    fontWeight: '800',
    lineHeight: 19.5,
    color: Colors.slateText,
  },
  watchStream: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.navyMid,
  },
  watchBody: {
    fontSize: 12,
    lineHeight: 17.5,
    color: Colors.slateMuted,
  },
  watchLabel: {
    fontWeight: '800',
    color: Colors.slateText,
  },
  watchNote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
    backgroundColor: Colors.reserveGoldLight,
    borderWidth: 1,
    borderColor: Colors.reserveGoldBorder,
    borderRadius: 9,
    padding: 8,
  },
  watchNoteTxt: {
    flex: 1,
    fontSize: 11,
    lineHeight: 16,
    fontWeight: '600',
    color: '#92400E',
  },
  emptyCard: {
    padding: 18,
    alignItems: 'center',
    backgroundColor: Colors.slateSurface,
    borderRadius: Radii.sm,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
  },
  emptyTxt: {
    fontSize: 12.5,
    fontWeight: '600',
    color: Colors.slateDim,
    textAlign: 'center',
  },
});
