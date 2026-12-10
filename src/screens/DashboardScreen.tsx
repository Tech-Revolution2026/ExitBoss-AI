import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  TrendingUp,
  Brain,
  FileText,
  Award,
  ChevronRight,
  Flame,
  Target,
  Sparkles,
  PlayCircle,
  Clock,
  Layers,
  ArrowUpRight,
} from 'lucide-react-native';
import { THEME } from '../theme';
import { GlassCard } from '../components/GlassCard';
import { GlowButton } from '../components/GlowButton';
import { SAMPLE_TOPICS, SAMPLE_DOCUMENTS, SAMPLE_EXAMS } from '../data/mockData';

const { width } = Dimensions.get('window');

interface DashboardProps {
  onStartQuiz: () => void;
  onOpenDocument: (id: string) => void;
  onOpenExam: (id: string) => void;
  onOpenAIStudy: () => void;
}

export const DashboardScreen: React.FC<DashboardProps> = ({
  onStartQuiz,
  onOpenDocument,
  onOpenExam,
  onOpenAIStudy,
}) => {
  const readinessScore = 78; // 78% Exit Exam Predicted Readiness
  const targetDate = 'July 15, 2026';
  const daysRemaining = 52;

  // Floating animation for readiness orb
  const floatAnim = useRef(new Animated.Value(0)).current;
  const pulseBadge = useRef(new Animated.Value(1)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // 1. Floating orb
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -8,
          duration: 1800,
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 1800,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // 2. Continuous subtle pulse on Blueprint badge & flame
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseBadge, {
          toValue: 1.08,
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(pulseBadge, {
          toValue: 0.96,
          duration: 1200,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // 3. Fluid load of progress bar
    Animated.timing(progressAnim, {
      toValue: readinessScore,
      duration: 1500,
      useNativeDriver: false,
    }).start();
  }, []);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
      {/* Hero: National Exit Exam Readiness Card */}
      <GlassCard variant="glowCyan" style={styles.heroCard}>
        <View style={styles.heroHeader}>
          <View>
            <View style={styles.heroBadgeRow}>
              <Animated.View style={[styles.liveTag, { transform: [{ scale: pulseBadge }] }]}>
                <View style={styles.livePulse} />
                <Text style={styles.liveText}>2026 EXIT EXAM BLUEPRINT</Text>
              </Animated.View>
            </View>
            <Text style={styles.heroHeading}>Exam Readiness</Text>
            <Text style={styles.heroSubtitle}>
              Target: <Text style={styles.boldText}>{targetDate}</Text> ({daysRemaining} days left)
            </Text>
          </View>

          {/* Glowing Animated Circular Indicator */}
          <Animated.View style={[styles.readinessOrbContainer, { transform: [{ translateY: floatAnim }] }]}>
            <LinearGradient
              colors={THEME.colors.gradientPrimary}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.orbGradient}
            >
              <Text style={styles.orbPercent}>{readinessScore}%</Text>
              <Text style={styles.orbLabel}>READY</Text>
            </LinearGradient>
          </Animated.View>
        </View>

        {/* Progress Bar with Grade Zone */}
        <View style={styles.progressSection}>
          <View style={styles.progressTrack}>
            <Animated.View
              style={[
                styles.progressFill,
                {
                  width: progressAnim.interpolate({
                    inputRange: [0, 100],
                    outputRange: ['0%', '100%'],
                  }),
                },
              ]}
            >
              <LinearGradient
                colors={THEME.colors.gradientPrimary}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={StyleSheet.absoluteFill}
              />
            </Animated.View>
          </View>
          <View style={styles.progressLabels}>
            <Text style={styles.passLineText}>Passing Threshold: 50%</Text>
            <Text style={styles.distinctionText}>Distinction: 75%+</Text>
          </View>
        </View>

        {/* Quick Launch Actions */}
        <View style={styles.heroActions}>
          <GlowButton
            title="Start AI Diagnostic Quiz"
            variant="gold"
            icon={<Sparkles size={16} color="#281A00" />}
            onPress={onStartQuiz}
            style={styles.flexBtn}
          />
          <GlowButton
            title="Deep Study"
            variant="outline"
            icon={<Brain size={16} color={THEME.colors.primary} />}
            onPress={onOpenAIStudy}
            style={styles.flexBtnOutline}
          />
        </View>
      </GlassCard>

      {/* Weak Topics to Prioritize (Direct MoE Exit Exam Guidance) */}
      <View style={styles.sectionHeaderRow}>
        <View style={styles.sectionTitleWithIcon}>
          <Target size={18} color={THEME.colors.warning} />
          <Text style={styles.sectionTitle}>High-Yield Weak Topics</Text>
        </View>
        <TouchableOpacity onPress={onStartQuiz}>
          <Text style={styles.sectionActionText}>Drill All</Text>
        </TouchableOpacity>
      </View>

      {SAMPLE_TOPICS.filter((t) => t.status === 'weak' || t.status === 'moderate').map((topic) => (
        <TouchableOpacity
          key={topic.id}
          activeOpacity={0.8}
          onPress={onStartQuiz}
        >
          <GlassCard style={styles.topicCard}>
            <View style={styles.topicRow}>
              <View style={styles.topicInfo}>
                <Text style={styles.topicCourse}>{topic.courseName}</Text>
                <Text style={styles.topicTitle}>{topic.topicName}</Text>
                <View style={styles.topicMetaRow}>
                  <Text style={styles.topicMeta}>Mastery: {topic.masteryPercentage}%</Text>
                  <Text style={styles.metaDivider}>•</Text>
                  <Text style={styles.topicMeta}>{topic.totalQuestionsAttempted} Questions</Text>
                </View>
              </View>

              <View style={styles.topicActionBadge}>
                <View
                  style={[
                    styles.statusPill,
                    {
                      backgroundColor:
                        topic.status === 'weak'
                          ? 'rgba(239, 68, 68, 0.18)'
                          : 'rgba(245, 158, 11, 0.18)',
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      {
                        color:
                          topic.status === 'weak'
                            ? THEME.colors.error
                            : THEME.colors.warning,
                      },
                    ]}
                  >
                    {topic.status === 'weak' ? 'Needs Review' : 'Moderate'}
                  </Text>
                </View>
                <ChevronRight size={18} color={THEME.colors.textMuted} />
              </View>
            </View>
          </GlassCard>
        </TouchableOpacity>
      ))}

      {/* Full Mock Exam Simulations */}
      <View style={[styles.sectionHeaderRow, { marginTop: THEME.spacing.xl }]}>
        <View style={styles.sectionTitleWithIcon}>
          <Award size={18} color={THEME.colors.gold} />
          <Text style={styles.sectionTitle}>Official Timed Simulations</Text>
        </View>
      </View>

      {SAMPLE_EXAMS.map((exam) => (
        <TouchableOpacity
          key={exam.id}
          activeOpacity={0.8}
          onPress={() => onOpenExam(exam.id)}
        >
          <GlassCard variant={exam.difficulty === 'Comprehensive Mock' ? 'glowGold' : 'normal'} style={styles.examCard}>
            <View style={styles.examCardTop}>
              <View style={styles.examPillRow}>
                <View style={styles.examTypePill}>
                  <Text style={styles.examTypePillText}>{exam.difficulty}</Text>
                </View>
                <View style={styles.examTimeBadge}>
                  <Clock size={12} color={THEME.colors.textSecondary} />
                  <Text style={styles.examTimeText}>{exam.durationMinutes} mins</Text>
                </View>
                <View style={styles.examTimeBadge}>
                  <Layers size={12} color={THEME.colors.textSecondary} />
                  <Text style={styles.examTimeText}>{exam.questionCount} MCQs</Text>
                </View>
              </View>

              <Text style={styles.examTitle}>{exam.title}</Text>
              <Text style={styles.examSubtitle}>{exam.courseTitle}</Text>

              {exam.highestScore && (
                <View style={styles.bestScoreBadge}>
                  <Text style={styles.bestScoreLabel}>
                    Best Score: <Text style={styles.bestScoreValue}>{exam.highestScore}%</Text>
                  </Text>
                </View>
              )}
            </View>

            <View style={styles.examFooter}>
              <Text style={styles.examRuleNote}>* Server-authoritative timer • Idempotent auto-save</Text>
              <View style={styles.startRow}>
                <Text style={styles.startExamText}>Start Simulation</Text>
                <ArrowUpRight size={16} color={THEME.colors.primary} />
              </View>
            </View>
          </GlassCard>
        </TouchableOpacity>
      ))}

      {/* Grounded Course Documents */}
      <View style={[styles.sectionHeaderRow, { marginTop: THEME.spacing.xl }]}>
        <View style={styles.sectionTitleWithIcon}>
          <FileText size={18} color={THEME.colors.primary} />
          <Text style={styles.sectionTitle}>Uploaded Course Notes & PDFs</Text>
        </View>
      </View>

      {SAMPLE_DOCUMENTS.map((doc) => (
        <TouchableOpacity
          key={doc.id}
          activeOpacity={0.8}
          onPress={() => onOpenDocument(doc.id)}
        >
          <GlassCard style={styles.docCard}>
            <View style={styles.docRow}>
              <View style={styles.docIconContainer}>
                <FileText size={20} color={THEME.colors.primary} />
              </View>
              <View style={styles.docDetails}>
                <Text style={styles.docTitle} numberOfLines={1}>{doc.title}</Text>
                <Text style={styles.docMeta}>
                  {doc.courseCode} • {doc.pageCount} pages • {doc.fileSize}
                </Text>
              </View>
              <View style={styles.docStatusBadge}>
                <Text style={styles.docStatusText}>Grounded</Text>
              </View>
            </View>
          </GlassCard>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background,
  },
  content: {
    padding: THEME.spacing.lg,
    paddingBottom: 40,
    width: '100%',
    maxWidth: 960,
    alignSelf: 'center',
  },
  heroCard: {
    marginBottom: THEME.spacing.xl,
  },
  heroHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  liveTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 210, 255, 0.12)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: THEME.radius.full,
    borderWidth: 1,
    borderColor: 'rgba(0, 210, 255, 0.3)',
  },
  livePulse: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: THEME.colors.primary,
    marginRight: 6,
  },
  liveText: {
    fontSize: 10,
    fontWeight: '800',
    color: THEME.colors.primary,
    letterSpacing: 0.5,
  },
  heroHeading: {
    fontSize: 22,
    fontWeight: '900',
    color: '#FFFFFF',
    marginTop: 4,
  },
  heroSubtitle: {
    fontSize: 12,
    color: THEME.colors.textSecondary,
    marginTop: 2,
  },
  boldText: {
    color: THEME.colors.gold,
    fontWeight: '700',
  },
  readinessOrbContainer: {
    width: 76,
    height: 76,
    borderRadius: 38,
    padding: 3,
    backgroundColor: 'rgba(0, 210, 255, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  orbGradient: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
  },
  orbPercent: {
    fontSize: 20,
    fontWeight: '900',
    color: '#070B19',
  },
  orbLabel: {
    fontSize: 9,
    fontWeight: '900',
    color: '#070B19',
    letterSpacing: 0.5,
  },
  progressSection: {
    marginTop: 18,
  },
  progressTrack: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  passLineText: {
    fontSize: 11,
    color: THEME.colors.textMuted,
  },
  distinctionText: {
    fontSize: 11,
    color: THEME.colors.gold,
    fontWeight: '600',
  },
  heroActions: {
    flexDirection: 'row',
    marginTop: 18,
    gap: 10,
  },
  flexBtn: {
    flex: 1.3,
  },
  flexBtnOutline: {
    flex: 1,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: THEME.spacing.md,
  },
  sectionTitleWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  sectionActionText: {
    fontSize: 13,
    color: THEME.colors.primary,
    fontWeight: '700',
  },
  topicCard: {
    marginBottom: 10,
  },
  topicRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  topicInfo: {
    flex: 1,
    paddingRight: 10,
  },
  topicCourse: {
    fontSize: 11,
    color: THEME.colors.primary,
    fontWeight: '700',
  },
  topicTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: 2,
  },
  topicMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  topicMeta: {
    fontSize: 11,
    color: THEME.colors.textSecondary,
  },
  metaDivider: {
    marginHorizontal: 6,
    color: THEME.colors.textMuted,
  },
  topicActionBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: THEME.radius.full,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },
  examCard: {
    marginBottom: 14,
  },
  examCardTop: {
    marginBottom: 12,
  },
  examPillRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  examTypePill: {
    backgroundColor: 'rgba(255, 215, 0, 0.15)',
    borderColor: 'rgba(255, 215, 0, 0.35)',
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: THEME.radius.sm,
  },
  examTypePillText: {
    fontSize: 10,
    fontWeight: '800',
    color: THEME.colors.gold,
  },
  examTimeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: THEME.radius.sm,
  },
  examTimeText: {
    fontSize: 10,
    color: THEME.colors.textSecondary,
    fontWeight: '600',
  },
  examTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  examSubtitle: {
    fontSize: 12,
    color: THEME.colors.textSecondary,
    marginTop: 2,
  },
  bestScoreBadge: {
    marginTop: 6,
  },
  bestScoreLabel: {
    fontSize: 12,
    color: THEME.colors.textSecondary,
  },
  bestScoreValue: {
    color: THEME.colors.success,
    fontWeight: '800',
  },
  examFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.06)',
    paddingTop: 10,
  },
  examRuleNote: {
    fontSize: 10,
    color: THEME.colors.textMuted,
    fontStyle: 'italic',
  },
  startRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  startExamText: {
    fontSize: 13,
    fontWeight: '800',
    color: THEME.colors.primary,
  },
  docCard: {
    marginBottom: 10,
  },
  docRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  docIconContainer: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: 'rgba(0, 210, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  docDetails: {
    flex: 1,
  },
  docTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  docMeta: {
    fontSize: 11,
    color: THEME.colors.textSecondary,
    marginTop: 2,
  },
  docStatusBadge: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: THEME.radius.full,
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.3)',
  },
  docStatusText: {
    fontSize: 10,
    fontWeight: '800',
    color: THEME.colors.success,
  },
});
