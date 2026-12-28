import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { Send, Sparkles, Trash2, X } from 'lucide-react-native';
import { EXAM_TRACK_MAP } from '../../shared/examCatalog';
import { AiChatMessageDTO, AiQuestionContext } from '../../shared/types';
import { useDailyCoach } from '../context/DailyCoachContext';
import {
  clearAiChatThread,
  fetchAiChatHistory,
  sendAiChatMessage,
} from '../services/neonBackend';
import { Colors, Radii } from '../theme/colors';

interface Props {
  visible: boolean;
  onClose: () => void;
  questionContext?: AiQuestionContext | null;
}

const GENERAL_STARTERS = [
  'Teach me JSM, Pascal 3:3:1 CI & AB Rule simply',
  'Explain Repo, SDF, MSF, CRR & SLR in simple words',
  'Explain "Only a few A are B" & Thread Method simply',
  'Check my weak areas and build today’s best plan',
];

const GA_STARTERS = [
  'Explain this GA topic in super simple words',
  'Give me a short memory trick for these numbers',
  'What mistake or swap do exams ask here?',
  'Make 3 easy practice MCQs from this topic',
];

const CONCEPT_STARTERS = [
  'Give me a 10s analogy & slow vs topper comparison',
  'Compare Ashish, Kaushik & Navneet (Viral Maths) tricks',
  'Give me 3 practice questions (easy → Mains level)',
  'Compress this chapter into a 4-line cheat sheet',
];

const QUESTION_STARTERS = [
  'Explain this like I am a complete beginner',
  'Show the fastest Ashish / Kaushik / Navneet shortcut',
  'Why is the tempting wrong option wrong?',
  'Give me a 1-line memory hook for this',
];

function renderFormattedMessage(content: string, isUser: boolean) {
  const parts = content.split(/(\*\*[^*\n]+\*\*|\*[^*\n]+\*)/g);
  return (
    <Text style={[styles.bubbleTxt, isUser && styles.userBubbleTxt]}>
      {parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
          return (
            <Text key={i} style={{ fontWeight: '900' }}>
              {part.slice(2, -2)}
            </Text>
          );
        }
        if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
          return (
            <Text key={i} style={{ fontStyle: 'italic' }}>
              {part.slice(1, -1)}
            </Text>
          );
        }
        return part;
      })}
    </Text>
  );
}

function AiCoachModal({ visible, onClose, questionContext }: Props) {
  const insets = useSafeAreaInsets();
  const { examFocus } = useDailyCoach();
  const track = EXAM_TRACK_MAP[examFocus];
  const scrollRef = useRef<ScrollView>(null);

  const threadId = questionContext ? `q:${questionContext.questionKey}` : 'general';

  const [messages, setMessages] = useState<AiChatMessageDTO[]>([]);
  const [input, setInput] = useState('');
  const [loadingHist, setLoadingHist] = useState(false);
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!visible) return;
    let alive = true;
    setLoadingHist(true);
    setErrorMsg(null);
    fetchAiChatHistory(threadId)
      .then((res) => {
        if (alive) setMessages(res.messages);
      })
      .catch(() => {
        if (alive) setMessages([]);
      })
      .finally(() => {
        if (alive) setLoadingHist(false);
      });
    return () => {
      alive = false;
    };
  }, [visible, threadId]);

  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(() => {
      scrollRef.current?.scrollToEnd({ animated: true });
    }, 80);
    return () => clearTimeout(t);
  }, [messages.length, sending, visible]);

  const handleSend = async (rawText?: string) => {
    const text = (rawText ?? input).trim();
    if (!text || sending) return;

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    setInput('');
    setErrorMsg(null);
    setSending(true);

    const tempId = `temp-${Date.now()}`;
    const optimisticUser: AiChatMessageDTO = {
      id: tempId,
      threadId,
      role: 'user',
      content: text,
      questionKey: questionContext?.questionKey ?? null,
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, optimisticUser]);

    try {
      const res = await sendAiChatMessage({
        message: text,
        threadId,
        questionContext: questionContext ?? null,
      });
      setMessages((prev) => [
        ...prev.filter((m) => m.id !== tempId),
        res.userMessage,
        res.reply,
      ]);
    } catch (err: any) {
      setMessages((prev) => prev.filter((m) => m.id !== tempId));
      setInput(text);
      const msg = err?.message || 'Could not reach your mentor right now.';
      setErrorMsg(
        msg.toLowerCase().includes('not configured')
          ? 'Mentor chat unavailable right now. Please try again shortly.'
          : msg
      );
    } finally {
      setSending(false);
    }
  };

  const handleClear = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    setMessages([]);
    setErrorMsg(null);
    try {
      await clearAiChatThread(threadId);
    } catch {
      // ignore if empty/offline
    }
  };

  const isConceptThread = Boolean(questionContext?.questionKey.startsWith('concept:'));
  const isGaThread = Boolean(questionContext?.questionKey.startsWith('ga:') || questionContext?.topicId.startsWith('ga-'));
  const starters = isGaThread
    ? GA_STARTERS
    : isConceptThread
    ? CONCEPT_STARTERS
    : questionContext
    ? QUESTION_STARTERS
    : GENERAL_STARTERS;

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView
        style={[styles.root, { paddingTop: Math.max(insets.top + 8, 16) }]}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable onPress={onClose} style={styles.iconBtn}>
            <X size={20} color="#FFFFFF" strokeWidth={2.5} />
          </Pressable>
          <View style={{ flex: 1 }}>
            <View style={styles.titleRow}>
              <Sparkles size={14} color={Colors.reserveGoldBright} />
              <Text style={styles.headerTitle}>QuantFlow Sensei</Text>
              <View style={styles.modelPill}>
                <Text style={styles.modelPillTxt}>Mentor</Text>
              </View>
            </View>
            <Text style={styles.headerSub}>
              {track.shortLabel} ({track.penaltyLabel}) • GA, Quant &amp; Reasoning
            </Text>
          </View>
          <Pressable onPress={handleClear} style={styles.iconBtn}>
            <Trash2 size={16} color="rgba(255,255,255,0.85)" strokeWidth={2.2} />
          </Pressable>
        </View>

        {/* Attached Question Banner */}
        {questionContext ? (
          <View style={styles.qBanner}>
            <Text style={styles.qBannerTag}>ATTACHED QUESTION • ANSWER: {questionContext.correctOption}</Text>
            <Text style={styles.qBannerTxt} numberOfLines={2}>
              {questionContext.prompt}
            </Text>
          </View>
        ) : null}

        {/* Chat Feed */}
        <ScrollView
          ref={scrollRef}
          style={styles.feed}
          contentContainerStyle={styles.feedContent}
          keyboardShouldPersistTaps="handled"
        >
          {loadingHist ? (
            <View style={styles.centerNote}>
              <ActivityIndicator size="small" color={Colors.navyMid} />
              <Text style={styles.centerNoteTxt}>Loading chat history…</Text>
            </View>
          ) : messages.length === 0 ? (
            <View style={styles.emptyCard}>
              <View style={styles.emptyIconWrap}>
                <Sparkles size={22} color={Colors.reserveGoldBright} />
              </View>
              <Text style={styles.emptyTitle}>
                {questionContext
                  ? 'Ask anything about this question'
                  : 'Your Simple GA, Quant & Reasoning Tutor'}
              </Text>
              <Text style={styles.emptySub}>
                Trained on all 36 Quant &amp; Reasoning chapters, 235 rules, Ashish Arora, Kaushik Mohanty &amp; Navneet Tiwari (Viral Maths) shortcuts, GA capsules, PIB, MCQs, abbreviations &amp; your live progress.
              </Text>
              <View style={styles.chipsWrap}>
                {starters.map((prompt) => (
                  <Pressable
                    key={prompt}
                    onPress={() => handleSend(prompt)}
                    style={({ pressed }) => [styles.starterChip, pressed && { opacity: 0.8 }]}
                  >
                    <Text style={styles.starterChipTxt}>{prompt}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ) : (
            messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <View
                  key={msg.id}
                  style={[styles.bubble, isUser ? styles.userBubble : styles.aiBubble]}
                >
                  {!isUser ? (
                    <Text style={styles.aiSpeakerTag}>SENSEI</Text>
                  ) : null}
                  {renderFormattedMessage(msg.content, isUser)}
                </View>
              );
            })
          )}

          {sending ? (
            <View style={[styles.bubble, styles.aiBubble, styles.typingBubble]}>
              <ActivityIndicator size="small" color={Colors.navyMid} />
              <Text style={styles.typingTxt}>Writing a simple answer…</Text>
            </View>
          ) : null}

          {errorMsg ? (
            <View style={styles.errBanner}>
              <Text style={styles.errTxt}>{errorMsg}</Text>
            </View>
          ) : null}
        </ScrollView>

        {/* Composer */}
        <View style={[styles.composer, { paddingBottom: Math.max(insets.bottom, 10) }]}>
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder={
              questionContext
                ? 'Ask a doubt on this exact question…'
                : 'Ask anything about GA, Quant, or Reasoning…'
            }
            placeholderTextColor={Colors.slateDim}
            style={styles.input}
            multiline
            maxLength={2000}
            returnKeyType="send"
            onSubmitEditing={() => handleSend()}
          />
          <Pressable
            onPress={() => handleSend()}
            disabled={sending || !input.trim()}
            style={({ pressed }) => [
              styles.sendBtn,
              (!input.trim() || sending) && styles.sendBtnDisabled,
              pressed && { opacity: 0.85 },
            ]}
          >
            <Send size={17} color={Colors.reserveGoldBright} strokeWidth={2.5} />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

export default React.memo(AiCoachModal);

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.slateCanvas,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.navyDeep,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  iconBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '900',
  },
  modelPill: {
    backgroundColor: 'rgba(245,183,0,0.2)',
    borderWidth: 1,
    borderColor: 'rgba(245,183,0,0.45)',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: Radii.pill,
  },
  modelPillTxt: {
    color: Colors.reserveGoldBright,
    fontSize: 9.5,
    fontWeight: '900',
  },
  headerSub: {
    color: 'rgba(255,255,255,0.72)',
    fontSize: 11,
    fontWeight: '700',
    marginTop: 1,
  },
  qBanner: {
    backgroundColor: Colors.navyTint,
    borderBottomWidth: 1,
    borderBottomColor: Colors.navyBorder,
    paddingHorizontal: 14,
    paddingVertical: 9,
    gap: 2,
  },
  qBannerTag: {
    color: Colors.navyDeep,
    fontSize: 9.5,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  qBannerTxt: {
    color: Colors.slateText,
    fontSize: 12,
    fontWeight: '700',
    lineHeight: 16,
  },
  feed: {
    flex: 1,
  },
  feedContent: {
    padding: 14,
    gap: 10,
  },
  centerNote: {
    alignItems: 'center',
    paddingVertical: 28,
    gap: 8,
  },
  centerNoteTxt: {
    color: Colors.slateDim,
    fontSize: 12.5,
    fontWeight: '700',
  },
  emptyCard: {
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 18,
    padding: 18,
    alignItems: 'center',
    gap: 10,
    marginTop: 10,
  },
  emptyIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: Colors.navyDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    color: Colors.navyDeep,
    fontSize: 16,
    fontWeight: '900',
    textAlign: 'center',
  },
  emptySub: {
    color: Colors.slateMuted,
    fontSize: 12.5,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 18,
  },
  chipsWrap: {
    width: '100%',
    gap: 7,
    marginTop: 4,
  },
  starterChip: {
    backgroundColor: Colors.navyTint,
    borderWidth: 1,
    borderColor: Colors.navyBorder,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  starterChipTxt: {
    color: Colors.navyDeep,
    fontSize: 12.5,
    fontWeight: '800',
  },
  bubble: {
    maxWidth: '88%',
    borderRadius: 16,
    paddingHorizontal: 13,
    paddingVertical: 10,
    gap: 3,
  },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: Colors.navyDeep,
    borderBottomRightRadius: 4,
  },
  aiBubble: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderBottomLeftRadius: 4,
  },
  aiSpeakerTag: {
    color: Colors.reserveGold,
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.6,
  },
  bubbleTxt: {
    color: Colors.slateText,
    fontSize: 13.5,
    fontWeight: '600',
    lineHeight: 20,
  },
  userBubbleTxt: {
    color: '#FFFFFF',
  },
  typingBubble: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  typingTxt: {
    color: Colors.slateMuted,
    fontSize: 12.5,
    fontWeight: '700',
  },
  errBanner: {
    backgroundColor: Colors.reserveGoldLight,
    borderWidth: 1,
    borderColor: Colors.reserveGoldBorder,
    borderRadius: 12,
    padding: 11,
  },
  errTxt: {
    color: '#92400E',
    fontSize: 12,
    fontWeight: '700',
    lineHeight: 17,
  },
  composer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
    backgroundColor: Colors.slateSurface,
    borderTopWidth: 1,
    borderTopColor: Colors.slateBorder,
    paddingHorizontal: 12,
    paddingTop: 10,
  },
  input: {
    flex: 1,
    minHeight: 42,
    maxHeight: 110,
    backgroundColor: Colors.slateCanvas,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: Colors.slateText,
    fontSize: 13.5,
    fontWeight: '600',
  },
  sendBtn: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: Colors.navyDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendBtnDisabled: {
    opacity: 0.45,
  },
});
