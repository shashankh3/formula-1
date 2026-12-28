import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { Eye, EyeOff, Search, X } from 'lucide-react-native';
import {
  GaLang,
  getGaAcronymFacts,
  getGaEliteCheatSheet,
  getGaNumberFacts,
  getGaOneLinerFacts,
  getGaReportMatrix,
  getGaUi,
  getSheetCatLabel,
} from '../../../shared/gaHindi';
import { expandGaAbbreviations } from '../../../shared/gaAbbreviations';
import { Colors, Radii } from '../../theme/colors';

type SheetTab = 'master' | 'numbers' | 'acronyms' | 'reports' | 'oneliners';

interface Props {
  lang?: GaLang;
}

export default function GaRapidSheetsView({ lang = 'en' }: Props) {
  const isHi = lang === 'hi';
  const ui = getGaUi(lang);
  const numberFacts = useMemo(() => getGaNumberFacts(lang), [lang]);
  const acronymFacts = useMemo(() => getGaAcronymFacts(lang), [lang]);
  const reportMatrix = useMemo(() => getGaReportMatrix(lang), [lang]);
  const oneLinerFacts = useMemo(() => getGaOneLinerFacts(lang), [lang]);
  const eliteCheatSheet = useMemo(() => getGaEliteCheatSheet(lang), [lang]);
  const ex = (t: string) => (isHi ? t : expandGaAbbreviations(t));

  const [sheet, setSheet] = useState<SheetTab>('numbers');
  const [query, setQuery] = useState('');
  const [catFilter, setCatFilter] = useState<string>('All');
  const [quizMask, setQuizMask] = useState(false);
  const [revealed, setRevealed] = useState<Set<string>>(new Set());

  const toggleReveal = (id: string) => {
    Haptics.selectionAsync().catch(() => {});
    setRevealed((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const numberCats = useMemo(
    () => ['All', ...Array.from(new Set(numberFacts.map((x) => x.category)))],
    [numberFacts]
  );

  const filteredNumbers = useMemo(() => {
    const q = query.trim().toLowerCase();
    const enList = getGaNumberFacts('en');
    return numberFacts.filter((row, idx) => {
      if (catFilter !== 'All' && row.category !== catFilter) return false;
      if (!q) return true;
      const enRow = enList[idx];
      return (
        row.item.toLowerCase().includes(q) ||
        row.value.toLowerCase().includes(q) ||
        row.note.toLowerCase().includes(q) ||
        (enRow
          ? enRow.item.toLowerCase().includes(q) ||
            enRow.value.toLowerCase().includes(q) ||
            enRow.note.toLowerCase().includes(q)
          : false)
      );
    });
  }, [numberFacts, query, catFilter]);

  const filteredAcronyms = useMemo(() => {
    const q = query.trim().toLowerCase();
    const enList = getGaAcronymFacts('en');
    return acronymFacts.filter((row, idx) => {
      if (!q) return true;
      const enRow = enList[idx];
      return (
        row.acronym.toLowerCase().includes(q) ||
        row.fullForm.toLowerCase().includes(q) ||
        row.oneLineContext.toLowerCase().includes(q) ||
        (enRow
          ? enRow.acronym.toLowerCase().includes(q) ||
            enRow.fullForm.toLowerCase().includes(q) ||
            enRow.oneLineContext.toLowerCase().includes(q)
          : false)
      );
    });
  }, [acronymFacts, query]);

  const filteredReports = useMemo(() => {
    const q = query.trim().toLowerCase();
    const enList = getGaReportMatrix('en');
    return reportMatrix.filter((row, idx) => {
      if (!q) return true;
      const enRow = enList[idx];
      return (
        row.report.toLowerCase().includes(q) ||
        row.publisher.toLowerCase().includes(q) ||
        row.indiaStat.toLowerCase().includes(q) ||
        (enRow
          ? enRow.report.toLowerCase().includes(q) ||
            enRow.publisher.toLowerCase().includes(q) ||
            enRow.indiaStat.toLowerCase().includes(q)
          : false)
      );
    });
  }, [reportMatrix, query]);

  const oneLinerCats = useMemo(
    () => ['All', ...Array.from(new Set(oneLinerFacts.map((x) => x.category)))],
    [oneLinerFacts]
  );

  const filteredOneLiners = useMemo(() => {
    const q = query.trim().toLowerCase();
    const enList = getGaOneLinerFacts('en');
    return oneLinerFacts.filter((row, idx) => {
      if (catFilter !== 'All' && row.category !== catFilter) return false;
      if (!q) return true;
      const enRow = enList[idx];
      return (
        row.prompt.toLowerCase().includes(q) ||
        row.answer.toLowerCase().includes(q) ||
        row.monthTag.toLowerCase().includes(q) ||
        (enRow
          ? enRow.prompt.toLowerCase().includes(q) ||
            enRow.answer.toLowerCase().includes(q) ||
            enRow.monthTag.toLowerCase().includes(q)
          : false)
      );
    });
  }, [oneLinerFacts, query, catFilter]);

  return (
    <View style={styles.wrap}>
      {/* Sheet Switcher */}
      <View style={styles.switcherRow}>
        {(
          [
            { id: 'master', label: ui.labels.masterSheetTab },
            { id: 'numbers', label: `${ui.labels.numbersSheetTab} (${numberFacts.length})` },
            { id: 'acronyms', label: `${ui.labels.acronymsSheetTab} (${acronymFacts.length})` },
            { id: 'reports', label: `${ui.labels.reportsSheetTab} (${reportMatrix.length})` },
            { id: 'oneliners', label: `${ui.labels.oneLinersSheetTab} (${oneLinerFacts.length})` },
          ] as const
        ).map((t) => {
          const active = sheet === t.id;
          return (
            <Pressable
              key={t.id}
              onPress={() => {
                Haptics.selectionAsync().catch(() => {});
                setSheet(t.id);
                setQuery('');
                setCatFilter('All');
                setRevealed(new Set());
              }}
              style={[styles.switchBtn, active && styles.switchBtnActive]}
            >
              <Text
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.78}
                style={[styles.switchTxt, active && styles.switchTxtActive]}
              >
                {t.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* Search + Blur-to-Quiz toggle */}
      <View style={styles.toolRow}>
        <View style={styles.searchBox}>
          <Search size={15} color={Colors.slateDim} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder={
              sheet === 'numbers'
                ? ui.labels.searchNumbers
                : sheet === 'acronyms'
                ? ui.labels.searchAcronyms
                : sheet === 'oneliners'
                ? ui.labels.searchOneLiners
                : sheet === 'master'
                ? ui.labels.searchCheat
                : ui.labels.searchReports
            }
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
            setQuizMask((v) => !v);
            setRevealed(new Set());
          }}
          style={[styles.maskBtn, quizMask && styles.maskBtnActive]}
        >
          {quizMask ? (
            <EyeOff size={15} color="#FFFFFF" />
          ) : (
            <Eye size={15} color={Colors.navyDeep} />
          )}
          <Text style={[styles.maskBtnTxt, quizMask && { color: '#FFFFFF' }]}>
            {quizMask ? ui.actions.masked : ui.actions.testMask}
          </Text>
        </Pressable>
      </View>

      {sheet === 'numbers' ? (
        <>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.catRow}
          >
            {numberCats.map((cat) => {
              const active = catFilter === cat;
              return (
                <Pressable
                  key={cat}
                  onPress={() => setCatFilter(cat)}
                  style={[styles.catChip, active && styles.catChipActive]}
                >
                  <Text style={[styles.catChipTxt, active && styles.catChipTxtActive]}>
                    {getSheetCatLabel(cat, lang)}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          <View style={styles.list}>
            {filteredNumbers.map((row) => {
              const isHidden = quizMask && !revealed.has(row.id);
              return (
                <Pressable
                  key={row.id}
                  onPress={() => quizMask && toggleReveal(row.id)}
                  style={styles.numRow}
                >
                  <View style={{ flex: 1, gap: 2 }}>
                    <Text style={styles.numCat}>
                      {getSheetCatLabel(row.category, lang)} · {row.verifiedAsOf}
                    </Text>
                    <Text style={styles.numItem}>{ex(row.item)}</Text>
                    <Text style={styles.numNote}>
                      {isHidden ? ui.labels.tapNoteValue : ex(row.note)}
                    </Text>
                  </View>
                  <View style={[styles.valBadge, isHidden && styles.valBadgeHidden]}>
                    <Text style={[styles.valBadgeTxt, isHidden && styles.valBadgeHiddenTxt]}>
                      {isHidden ? (isHi ? 'देखें?' : 'Tap?') : row.value}
                    </Text>
                  </View>
                </Pressable>
              );
            })}
          </View>
        </>
      ) : null}

      {sheet === 'acronyms' ? (
        <View style={styles.list}>
          {filteredAcronyms.map((row) => {
            const isHidden = quizMask && !revealed.has(row.id);
            return (
              <Pressable
                key={row.id}
                onPress={() => quizMask && toggleReveal(row.id)}
                style={styles.acrCard}
              >
                <View style={styles.acrHead}>
                  <Text style={styles.acrCode}>{row.acronym}</Text>
                  {row.focusLetter ? (
                    <View style={styles.focusPill}>
                      <Text style={styles.focusPillTxt}>
                        “{row.focusLetter}” = {isHidden ? '???' : row.focusMeaning}
                      </Text>
                    </View>
                  ) : null}
                </View>
                {isHidden ? (
                  <View style={styles.maskedLine}>
                    <Text style={styles.maskedLineTxt}>{ui.labels.tapFullForm}</Text>
                  </View>
                ) : (
                  <Text style={styles.acrFull}>{row.fullForm}</Text>
                )}
                <Text style={styles.acrCtx}>
                  {isHidden ? ui.labels.contextHidden : ex(row.oneLineContext)}
                </Text>
              </Pressable>
            );
          })}
        </View>
      ) : null}

      {sheet === 'reports' ? (
        <View style={styles.list}>
          {filteredReports.map((row) => {
            const isHidden = quizMask && !revealed.has(row.id);
            return (
              <Pressable
                key={row.id}
                onPress={() => quizMask && toggleReveal(row.id)}
                style={styles.repCard}
              >
                <View style={styles.repTop}>
                  <Text style={styles.repName}>{ex(row.report)}</Text>
                  <Text style={styles.repYear}>{row.year}</Text>
                </View>
                <View style={styles.repMetaRow}>
                  <View style={styles.repTag}>
                    <Text style={styles.repTagTxt}>
                      {isHidden ? ui.labels.tapPublisher : ex(row.publisher)}
                    </Text>
                  </View>
                  <Text style={styles.repFreq}>{row.frequency}</Text>
                </View>
                <Text style={styles.repStat}>
                  {isHidden ? ui.labels.tapIndiaRank : ex(row.indiaStat)}
                </Text>
                <Text style={styles.repBench}>
                  {isHidden ? ui.labels.benchmarkHidden : row.benchmark}
                </Text>
              </Pressable>
            );
          })}
        </View>
      ) : null}

      {sheet === 'master' ? (
        <View style={styles.list}>
          <View style={styles.cheatHero}>
            <Text style={styles.cheatKicker}>
              {isHi
                ? `सत्यापित ${eliteCheatSheet.verifiedAsOf} · लक्ष्य ${eliteCheatSheet.examTarget}`
                : `VERIFIED ${eliteCheatSheet.verifiedAsOf.toUpperCase()} · ${eliteCheatSheet.examTarget.toUpperCase()}`}
            </Text>
            <Text style={styles.cheatTitle}>{eliteCheatSheet.title}</Text>
          </View>
          {eliteCheatSheet.sections
            .filter((sec) => {
              const q = query.trim().toLowerCase();
              if (!q) return true;
              return (
                sec.title.toLowerCase().includes(q) ||
                sec.bullets.some((b) => b.toLowerCase().includes(q))
              );
            })
            .map((sec) => (
              <View key={sec.id} style={styles.cheatCard}>
                <View style={styles.cheatHeadRow}>
                  <Text style={styles.cheatTag}>{sec.tag}</Text>
                  <Text style={styles.cheatSecTitle}>{sec.title}</Text>
                </View>
                {sec.bullets.map((b, bi) => (
                  <Text key={bi} style={styles.cheatBullet}>
                    • {b}
                  </Text>
                ))}
              </View>
            ))}
        </View>
      ) : null}

      {sheet === 'oneliners' ? (
        <>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.catRow}
          >
            {oneLinerCats.map((cat) => {
              const active = catFilter === cat;
              return (
                <Pressable
                  key={cat}
                  onPress={() => setCatFilter(cat)}
                  style={[styles.catChip, active && styles.catChipActive]}
                >
                  <Text style={[styles.catChipTxt, active && styles.catChipTxtActive]}>
                    {getSheetCatLabel(cat, lang)}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          <View style={styles.list}>
            {filteredOneLiners.map((row) => {
              const isHidden = quizMask && !revealed.has(row.id);
              return (
                <Pressable
                  key={row.id}
                  onPress={() => quizMask && toggleReveal(row.id)}
                  style={styles.oneLinerCard}
                >
                  <Text style={styles.numCat}>
                    {getSheetCatLabel(row.category, lang)} · {row.monthTag}
                  </Text>
                  <Text style={styles.numItem}>{ex(row.prompt)}</Text>
                  <View style={[styles.oneLinerAns, isHidden && styles.valBadgeHidden]}>
                    <Text style={[styles.oneLinerAnsTxt, isHidden && styles.valBadgeHiddenTxt]}>
                      {isHidden ? ui.labels.tapAnswer : ex(row.answer)}
                    </Text>
                  </View>
                </Pressable>
              );
            })}
          </View>
        </>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: 11,
  },
  switcherRow: {
    flexDirection: 'row',
    backgroundColor: Colors.navyTint,
    borderRadius: Radii.sm,
    padding: 3,
    gap: 3,
  },
  switchBtn: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 3,
    borderRadius: 9,
    alignItems: 'center',
  },
  switchBtnActive: {
    backgroundColor: Colors.navyDeep,
  },
  switchTxt: {
    fontSize: 10.5,
    fontWeight: '700',
    color: Colors.navyDeep,
  },
  switchTxtActive: {
    color: '#FFFFFF',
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
    backgroundColor: Colors.reserveGoldLight,
    borderColor: Colors.reserveGoldBorder,
  },
  catChipTxt: {
    fontSize: 11.5,
    fontWeight: '700',
    color: Colors.slateMuted,
  },
  catChipTxtActive: {
    color: '#92400E',
  },
  list: {
    gap: 8,
  },
  numRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.slateSurface,
    borderRadius: Radii.sm,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    padding: 12,
  },
  numCat: {
    fontSize: 9.5,
    fontWeight: '800',
    color: Colors.slateDim,
    letterSpacing: 0.35,
  },
  numItem: {
    fontSize: 13.5,
    fontWeight: '700',
    color: Colors.slateText,
  },
  numNote: {
    fontSize: 11.5,
    color: Colors.slateMuted,
  },
  valBadge: {
    minWidth: 80,
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 9,
    backgroundColor: Colors.navyTint,
    borderWidth: 1,
    borderColor: Colors.navyBorder,
    alignItems: 'center',
  },
  valBadgeHidden: {
    backgroundColor: Colors.navyDeep,
    borderColor: Colors.navyDeep,
  },
  valBadgeTxt: {
    fontSize: 12.5,
    fontWeight: '900',
    color: Colors.navyDeep,
    fontVariant: ['tabular-nums'],
    textAlign: 'center',
  },
  valBadgeHiddenTxt: {
    color: '#FFFFFF',
    fontSize: 11,
  },
  oneLinerCard: {
    backgroundColor: Colors.slateSurface,
    borderRadius: Radii.sm,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    padding: 12,
    gap: 6,
  },
  oneLinerAns: {
    alignSelf: 'flex-start',
    maxWidth: '100%',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    backgroundColor: Colors.navyTint,
    borderWidth: 1,
    borderColor: Colors.navyBorder,
  },
  oneLinerAnsTxt: {
    fontSize: 12.5,
    fontWeight: '800',
    color: Colors.navyDeep,
    lineHeight: 17,
  },
  cheatHero: {
    backgroundColor: Colors.navyDeep,
    borderRadius: 14,
    padding: 13,
    gap: 4,
  },
  cheatKicker: {
    fontSize: 9.5,
    fontWeight: '900',
    letterSpacing: 0.7,
    color: Colors.reserveGoldBright,
  },
  cheatTitle: {
    fontSize: 14.5,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  cheatCard: {
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 14,
    padding: 12,
    gap: 6,
  },
  cheatHeadRow: {
    gap: 4,
  },
  cheatTag: {
    alignSelf: 'flex-start',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.6,
    color: Colors.navyDeep,
    backgroundColor: Colors.reserveGoldLight,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: Radii.pill,
    overflow: 'hidden',
  },
  cheatSecTitle: {
    fontSize: 13,
    fontWeight: '900',
    color: Colors.navyDeep,
  },
  cheatBullet: {
    fontSize: 11.5,
    lineHeight: 17,
    color: Colors.slateText,
  },
  acrCard: {
    backgroundColor: Colors.slateSurface,
    borderRadius: Radii.sm,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    padding: 12,
    gap: 5,
  },
  acrHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  acrCode: {
    fontSize: 15,
    fontWeight: '900',
    color: Colors.navyDeep,
    letterSpacing: 0.3,
  },
  focusPill: {
    backgroundColor: Colors.reserveGoldLight,
    borderColor: Colors.reserveGoldBorder,
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radii.pill,
  },
  focusPillTxt: {
    fontSize: 11,
    fontWeight: '800',
    color: '#92400E',
  },
  acrFull: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.slateText,
  },
  maskedLine: {
    backgroundColor: Colors.navyDeep,
    alignSelf: 'flex-start',
    borderRadius: 7,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  maskedLineTxt: {
    color: '#FFFFFF',
    fontSize: 11.5,
    fontWeight: '700',
  },
  acrCtx: {
    fontSize: 11.5,
    color: Colors.slateMuted,
  },
  repCard: {
    backgroundColor: Colors.slateSurface,
    borderRadius: Radii.sm,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    padding: 12,
    gap: 5,
  },
  repTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  repName: {
    flex: 1,
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.navyDeep,
  },
  repYear: {
    fontSize: 10.5,
    fontWeight: '800',
    color: Colors.slateDim,
    backgroundColor: Colors.slateCanvas,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  repMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  repTag: {
    backgroundColor: Colors.navyTint,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  repTagTxt: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.navyMid,
  },
  repFreq: {
    fontSize: 11,
    color: Colors.slateDim,
    fontWeight: '600',
  },
  repStat: {
    fontSize: 12.5,
    fontWeight: '700',
    color: Colors.emerald,
  },
  repBench: {
    fontSize: 11,
    color: Colors.slateMuted,
  },
});
