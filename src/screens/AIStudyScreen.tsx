import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Send,
  Brain,
  Sparkles,
  BookOpen,
  FileCheck,
  Check,
  HelpCircle,
  Lightbulb,
  CornerDownRight,
} from 'lucide-react-native';
import { THEME } from '../theme';
import { GlassCard } from '../components/GlassCard';
import { ChatMessage } from '../types';

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-0',
    role: 'assistant',
    content:
      'Selam Tekalign! I am ExitBoss AI, your grounded study companion for the Ethiopian National Exit Exam.\n\nI cite exact lecture note pages & official MoE blueprints for all explanations. How can I help you today?',
    timestamp: 'Just now',
    citations: [
      {
        documentTitle: 'MoE National Exit Exam Blueprint - Computer Science 2026',
        page: 1,
        quote: 'Harmonized competencies for university exit evaluation.',
      },
    ],
  },
];

const PRESET_PROMPTS = [
  'Explain Dijkstra vs Bellman-Ford',
  'Summarize 3NF and BCNF differences',
  'Deadlock Avoidance Banker algorithm',
  'Subnetting calculation trick for /27',
];

export const AIStudyScreen: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollViewRef = useRef<any>(null);

  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: 'Now',
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      let aiReply: ChatMessage;

      if (text.toLowerCase().includes('dijkstra') || text.toLowerCase().includes('bellman')) {
        aiReply = {
          id: `ai-${Date.now()}`,
          role: 'assistant',
          content:
            '### Dijkstra vs Bellman-Ford Comparison\n\n1. **Edge Weights**: Dijkstra strictly requires **non-negative** edge weights. Bellman-Ford handles **negative weights** and detects negative weight cycles.\n2. **Time Complexity**: Dijkstra with a Fibonacci Heap runs in `O(E + V log V)`. Bellman-Ford runs in `O(V * E)`.\n3. **Greedy vs Dynamic Programming**: Dijkstra uses a greedy approach (relaxing minimum distance nodes), whereas Bellman-Ford repeatedly relaxes all edges `|V| - 1` times.',
          timestamp: 'Now',
          citations: [
            {
              documentTitle: 'MoE National Exit Exam Blueprint - Computer Science 2026',
              page: 19,
              quote: 'Topic 3.4: Graph Algorithms - Single source shortest path invariants and negative cycle detection.',
            },
          ],
        };
      } else if (text.toLowerCase().includes('3nf') || text.toLowerCase().includes('bcnf')) {
        aiReply = {
          id: `ai-${Date.now()}`,
          role: 'assistant',
          content:
            '### 3NF vs BCNF (Boyce-Codd Normal Form)\n\n- **3NF Rule**: For any functional dependency `X -> Y`, either `X` is a superkey OR `Y` is a prime attribute (part of any candidate key).\n- **BCNF Rule**: Stricter! For every non-trivial `X -> Y`, `X` **must be a superkey** without any exception for prime attributes.\n\nEvery relation in BCNF is guaranteed in 3NF, but not all 3NF relations are in BCNF.',
          timestamp: 'Now',
          citations: [
            {
              documentTitle: 'Database Normalization & BCNF Proof Techniques',
              page: 14,
              quote: 'Section 4.2: BCNF removes anomalies where non-superkey determinants determine prime attributes.',
            },
          ],
        };
      } else {
        aiReply = {
          id: `ai-${Date.now()}`,
          role: 'assistant',
          content: `Here is the grounded breakdown according to your uploaded course materials and the 2026 Exit Exam blueprint:\n\n**Key Principle**: For ${text}, focus on the standard definitions and algorithmic invariants tested in the MoE examination blueprint.\n\nWould you like me to generate 3 practice quiz questions on this exact concept?`,
          timestamp: 'Now',
          citations: [
            {
              documentTitle: 'MoE National Exit Exam Blueprint - Computer Science 2026',
              page: 8,
              quote: 'Domain-specific problem analysis and theoretical verification.',
            },
          ],
        };
      }

      setMessages((prev) => [...prev, aiReply]);
      setIsTyping(false);
    }, 1100);
  };

  useEffect(() => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  }, [messages, isTyping]);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={80}
    >
      {/* Grounded Status Banner */}
      <View style={styles.groundedBanner}>
        <Sparkles size={14} color={THEME.colors.primary} />
        <Text style={styles.groundedBannerText}>
          RAG Verified: Grounded in your 4 uploaded course PDFs & Exit Blueprint
        </Text>
      </View>

      {/* Messages ScrollView */}
      <ScrollView
        ref={scrollViewRef}
        style={styles.chatArea}
        contentContainerStyle={styles.chatContent}
        showsVerticalScrollIndicator={false}
      >
        {messages.map((msg) => (
          <View
            key={msg.id}
            style={[
              styles.messageWrapper,
              msg.role === 'user' ? styles.userWrapper : styles.assistantWrapper,
            ]}
          >
            {msg.role === 'assistant' ? (
              <GlassCard variant="glowCyan" style={styles.aiMessageCard}>
                <View style={styles.aiSenderHeader}>
                  <LinearGradient
                    colors={THEME.colors.gradientPrimary}
                    style={styles.aiBadgeIcon}
                  >
                    <Brain size={12} color="#070B19" />
                  </LinearGradient>
                  <Text style={styles.aiSenderName}>ExitBoss AI Tutor</Text>
                  <Text style={styles.aiTimestamp}>{msg.timestamp}</Text>
                </View>

                <Text style={styles.messageContentText}>{msg.content}</Text>

                {msg.citations && msg.citations.length > 0 && (
                  <View style={styles.citationsContainer}>
                    {msg.citations.map((c, i) => (
                      <View key={i} style={styles.citationBadge}>
                        <BookOpen size={11} color={THEME.colors.gold} />
                        <Text style={styles.citationBadgeText}>
                          {c.documentTitle} • <Text style={styles.goldText}>p.{c.page}</Text>
                        </Text>
                      </View>
                    ))}
                  </View>
                )}
              </GlassCard>
            ) : (
              <LinearGradient
                colors={THEME.colors.gradientPrimary}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.userBubble}
              >
                <Text style={styles.userMessageText}>{msg.content}</Text>
              </LinearGradient>
            )}
          </View>
        ))}

        {isTyping && (
          <View style={[styles.messageWrapper, styles.assistantWrapper]}>
            <GlassCard style={styles.typingCard}>
              <Text style={styles.typingText}>Searching course PDFs & synthesizing citation...</Text>
            </GlassCard>
          </View>
        )}
      </ScrollView>

      {/* Suggested Quick Prompts */}
      <View style={styles.quickPromptsRow}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.promptsContent}>
          {PRESET_PROMPTS.map((prompt, idx) => (
            <TouchableOpacity
              key={idx}
              style={styles.promptChip}
              onPress={() => handleSendMessage(prompt)}
            >
              <Lightbulb size={12} color={THEME.colors.gold} />
              <Text style={styles.promptChipText}>{prompt}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Bottom Input Field */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.inputField}
          placeholder="Ask a question from your course PDFs..."
          placeholderTextColor={THEME.colors.textMuted}
          value={inputText}
          onChangeText={setInputText}
          onSubmitEditing={() => handleSendMessage()}
          returnKeyType="send"
        />
        <TouchableOpacity
          style={[styles.sendButton, !inputText.trim() && styles.sendButtonDisabled]}
          onPress={() => handleSendMessage()}
          disabled={!inputText.trim()}
        >
          <LinearGradient
            colors={THEME.colors.gradientPrimary}
            style={styles.sendButtonGradient}
          >
            <Send size={18} color="#070B19" />
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background,
  },
  groundedBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(0, 210, 255, 0.08)',
    paddingVertical: 8,
    paddingHorizontal: THEME.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 210, 255, 0.15)',
  },
  groundedBannerText: {
    fontSize: 11,
    color: THEME.colors.primary,
    fontWeight: '700',
  },
  chatArea: {
    flex: 1,
  },
  chatContent: {
    padding: THEME.spacing.md,
    paddingBottom: 20,
    maxWidth: 900,
    width: '100%',
    alignSelf: 'center',
  },
  messageWrapper: {
    marginBottom: 14,
  },
  assistantWrapper: {
    alignSelf: 'flex-start',
    maxWidth: '92%',
  },
  userWrapper: {
    alignSelf: 'flex-end',
    maxWidth: '85%',
  },
  aiMessageCard: {
    padding: 12,
  },
  aiSenderHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 6,
  },
  aiBadgeIcon: {
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  aiSenderName: {
    fontSize: 12,
    fontWeight: '800',
    color: THEME.colors.primary,
  },
  aiTimestamp: {
    fontSize: 10,
    color: THEME.colors.textMuted,
    marginLeft: 'auto',
  },
  messageContentText: {
    fontSize: 14,
    color: '#FFFFFF',
    lineHeight: 22,
  },
  citationsContainer: {
    marginTop: 10,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.08)',
    gap: 4,
  },
  citationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: THEME.radius.sm,
  },
  citationBadgeText: {
    fontSize: 11,
    color: THEME.colors.textSecondary,
  },
  goldText: {
    color: THEME.colors.gold,
    fontWeight: '700',
  },
  userBubble: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: THEME.radius.lg,
    borderBottomRightRadius: 4,
  },
  userMessageText: {
    fontSize: 14,
    color: '#070B19',
    fontWeight: '600',
    lineHeight: 20,
  },
  typingCard: {
    padding: 12,
  },
  typingText: {
    fontSize: 12,
    color: THEME.colors.primary,
    fontStyle: 'italic',
  },
  quickPromptsRow: {
    paddingVertical: 8,
    backgroundColor: 'rgba(0,0,0,0.2)',
    width: '100%',
    alignItems: 'center',
  },
  promptsContent: {
    paddingHorizontal: THEME.spacing.md,
    gap: 8,
    maxWidth: 900,
  },
  promptChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: THEME.colors.backgroundElevated,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: THEME.radius.full,
  },
  promptChipText: {
    fontSize: 12,
    color: THEME.colors.textPrimary,
    fontWeight: '600',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: THEME.spacing.md,
    backgroundColor: THEME.colors.backgroundSecondary,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.08)',
    gap: 8,
    width: '100%',
    maxWidth: 900,
    alignSelf: 'center',
  },
  inputField: {
    flex: 1,
    backgroundColor: THEME.colors.backgroundElevated,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    borderRadius: THEME.radius.full,
    paddingHorizontal: 16,
    paddingVertical: 10,
    color: '#FFFFFF',
    fontSize: 14,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    overflow: 'hidden',
  },
  sendButtonDisabled: {
    opacity: 0.4,
  },
  sendButtonGradient: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
