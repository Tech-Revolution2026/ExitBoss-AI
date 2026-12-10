import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  CheckCircle2,
  XCircle,
  HelpCircle,
  BookOpen,
  ArrowRight,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Award,
} from 'lucide-react-native';
import { THEME } from '../theme';
import { GlassCard } from '../components/GlassCard';
import { GlowButton } from '../components/GlowButton';
import { MOCK_QUIZ_QUESTIONS } from '../data/mockData';

interface QuizScreenProps {
  onBack: () => void;
  onComplete: (score: number) => void;
}

export const QuizScreen: React.FC<QuizScreenProps> = ({ onBack, onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [userScore, setUserScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const currentQuestion = MOCK_QUIZ_QUESTIONS[currentIndex];
  const isCorrect = selectedOptionId === currentQuestion.correctOptionId;

  const handleSelectOption = (optId: string) => {
    if (isAnswerSubmitted) return;
    setSelectedOptionId(optId);
  };

  const handleCheckAnswer = () => {
    if (!selectedOptionId) return;
    setIsAnswerSubmitted(true);
    if (selectedOptionId === currentQuestion.correctOptionId) {
      setUserScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex + 1 < MOCK_QUIZ_QUESTIONS.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOptionId(null);
      setIsAnswerSubmitted(false);
    } else {
      setQuizFinished(true);
      onComplete(userScore + (isCorrect ? 1 : 0));
    }
  };

  const handleRestartQuiz = () => {
    setCurrentIndex(0);
    setSelectedOptionId(null);
    setIsAnswerSubmitted(false);
    setUserScore(0);
    setQuizFinished(false);
  };

  if (quizFinished) {
    const finalScorePercent = Math.round((userScore / MOCK_QUIZ_QUESTIONS.length) * 100);
    return (
      <View style={styles.container}>
        <View style={styles.resultsContainer}>
          <GlassCard variant="glowGold" style={styles.resultsCard}>
            <View style={styles.resultsCrownBadge}>
              <Text style={{ fontSize: 40 }}>🏆</Text>
            </View>
            <Text style={styles.resultsTitle}>Quiz Completed!</Text>
            <Text style={styles.resultsSubtitle}>National Exit Blueprint Drill</Text>

            <View style={styles.scoreCircle}>
              <Text style={styles.scoreNumber}>{finalScorePercent}%</Text>
              <Text style={styles.scoreDetail}>
                {userScore} / {MOCK_QUIZ_QUESTIONS.length} Questions Correct
              </Text>
            </View>

            <View style={styles.provenanceNote}>
              <ShieldCheck size={14} color={THEME.colors.primary} />
              <Text style={styles.provenanceText}>
                Every question is cross-referenced with your official curriculum.
              </Text>
            </View>

            <View style={styles.resultActions}>
              <GlowButton
                title="Practice Again"
                variant="outline"
                icon={<RotateCcw size={16} color={THEME.colors.primary} />}
                onPress={handleRestartQuiz}
                style={{ flex: 1 }}
              />
              <GlowButton
                title="Back to Dashboard"
                variant="gold"
                onPress={onBack}
                style={{ flex: 1 }}
              />
            </View>
          </GlassCard>
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      {/* Top Header & Progress */}
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Exit</Text>
        </TouchableOpacity>
        <Text style={styles.progressCounter}>
          Question {currentIndex + 1} of {MOCK_QUIZ_QUESTIONS.length}
        </Text>
        <View style={styles.scoreBadge}>
          <Text style={styles.scoreBadgeText}>Score: {userScore}</Text>
        </View>
      </View>

      {/* Progress Bar */}
      <View style={styles.progressBarBg}>
        <LinearGradient
          colors={THEME.colors.gradientPrimary}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[
            styles.progressBarFill,
            { width: `${((currentIndex + 1) / MOCK_QUIZ_QUESTIONS.length) * 100}%` },
          ]}
        />
      </View>

      {/* Provenance Badge */}
      <View style={styles.provenancePillRow}>
        <View
          style={[
            styles.provenanceBadge,
            currentQuestion.provenance === 'instructor_verified'
              ? styles.badgeVerified
              : currentQuestion.provenance === 'official_curriculum'
              ? styles.badgeOfficial
              : styles.badgeAI,
          ]}
        >
          <ShieldCheck size={12} color={THEME.colors.primary} />
          <Text style={styles.provenanceBadgeText}>
            {currentQuestion.provenance === 'instructor_verified'
              ? 'Instructor-Verified Item'
              : currentQuestion.provenance === 'official_curriculum'
              ? 'MoE Blueprint Question'
              : 'AI-Generated Practice (RAG Grounded)'}
          </Text>
        </View>
      </View>

      {/* Question Stem Card */}
      <GlassCard variant="glowCyan" style={styles.questionCard}>
        <Text style={styles.questionStem}>{currentQuestion.stem}</Text>
      </GlassCard>

      {/* Options */}
      <View style={styles.optionsList}>
        {currentQuestion.options.map((opt, idx) => {
          const letter = String.fromCharCode(65 + idx); // A, B, C, D
          const isSelected = selectedOptionId === opt.id;
          let optBorderColor = 'rgba(255, 255, 255, 0.1)';
          let badgeColor = 'rgba(255, 255, 255, 0.08)';
          let badgeTextColor = THEME.colors.textSecondary;

          if (isAnswerSubmitted) {
            if (opt.id === currentQuestion.correctOptionId) {
              optBorderColor = THEME.colors.success;
              badgeColor = 'rgba(16, 185, 129, 0.2)';
              badgeTextColor = THEME.colors.success;
            } else if (isSelected && !isCorrect) {
              optBorderColor = THEME.colors.error;
              badgeColor = 'rgba(239, 68, 68, 0.2)';
              badgeTextColor = THEME.colors.error;
            }
          } else if (isSelected) {
            optBorderColor = THEME.colors.primary;
            badgeColor = 'rgba(0, 210, 255, 0.25)';
            badgeTextColor = THEME.colors.primary;
          }

          return (
            <TouchableOpacity
              key={opt.id}
              activeOpacity={0.8}
              onPress={() => handleSelectOption(opt.id)}
              style={[styles.optionTouch, { borderColor: optBorderColor }]}
            >
              <View style={[styles.letterBadge, { backgroundColor: badgeColor }]}>
                <Text style={[styles.letterText, { color: badgeTextColor }]}>{letter}</Text>
              </View>
              <Text style={styles.optionText}>{opt.text}</Text>
              {isAnswerSubmitted && opt.id === currentQuestion.correctOptionId && (
                <CheckCircle2 size={18} color={THEME.colors.success} style={{ marginLeft: 6 }} />
              )}
              {isAnswerSubmitted && isSelected && !isCorrect && (
                <XCircle size={18} color={THEME.colors.error} style={{ marginLeft: 6 }} />
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Answer Verification & Citation Box */}
      {isAnswerSubmitted && (
        <GlassCard
          variant={isCorrect ? 'glowCyan' : 'normal'}
          style={styles.explanationCard}
        >
          <View style={styles.explanationHeader}>
            {isCorrect ? (
              <View style={styles.statusBadgeGreen}>
                <CheckCircle2 size={16} color={THEME.colors.success} />
                <Text style={styles.statusBadgeTextGreen}>
                  {['🔥 Boom! Pure Genius Alert!', '🎯 Spot on! MoE examiners are crying in the corner!', '👑 Exit Exam Boss in the house!', '🚀 Absolute perfection! Brain operating at 500 FPS!'][currentIndex % 4]}
                </Text>
              </View>
            ) : (
              <View style={styles.statusBadgeRed}>
                <XCircle size={16} color={THEME.colors.error} />
                <Text style={styles.statusBadgeTextRed}>
                  {['😅 Oops! Even Newton had apples fall on his head!', '🙈 Nice try! But the exam paper laughed a little!', '☕ Whoops! Coffee broke down mid-calculation?', '💀 Not quite! Don’t let your university professor see this!'][currentIndex % 4]}
                </Text>
              </View>
            )}
          </View>

          <View style={styles.funTutorRoast}>
            <Text style={styles.funTutorRoastText}>
              {isCorrect
                ? '😎 AI Tutor Roast: "Alright, don’t get too cocky now! Keep this same energy on the final national paper!"'
                : '🧠 AI Tutor Wake-Up Call: "No panic! Even Einstein failed his entrance exam first. Here is the real trick:"'}
            </Text>
          </View>

          <Text style={styles.explanationBody}>{currentQuestion.explanation}</Text>

          {/* Sourced RAG Citation */}
          <View style={styles.citationBox}>
            <View style={styles.citationTitleRow}>
              <BookOpen size={13} color={THEME.colors.gold} />
              <Text style={styles.citationTitle}>
                Source: {currentQuestion.citation.documentTitle} (Page {currentQuestion.citation.page})
              </Text>
            </View>
            <Text style={styles.citationQuote}>"{currentQuestion.citation.quote}"</Text>
          </View>
        </GlassCard>
      )}

      {/* Bottom Action Controls */}
      <View style={styles.bottomActions}>
        {!isAnswerSubmitted ? (
          <GlowButton
            title="Submit Answer"
            variant="gold"
            fullWidth
            disabled={!selectedOptionId}
            onPress={handleCheckAnswer}
          />
        ) : (
          <GlowButton
            title={
              currentIndex + 1 < MOCK_QUIZ_QUESTIONS.length
                ? 'Next Question'
                : 'See Final Results'
            }
            variant="primary"
            fullWidth
            icon={<ArrowRight size={16} color="#070B19" />}
            onPress={handleNextQuestion}
          />
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background,
  },
  scrollContent: {
    padding: THEME.spacing.lg,
    paddingBottom: 40,
    width: '100%',
    maxWidth: 820,
    alignSelf: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  backButton: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  backButtonText: {
    color: THEME.colors.primary,
    fontSize: 14,
    fontWeight: '700',
  },
  progressCounter: {
    color: THEME.colors.textSecondary,
    fontSize: 13,
    fontWeight: '600',
  },
  scoreBadge: {
    backgroundColor: 'rgba(255, 215, 0, 0.12)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: THEME.radius.full,
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.3)',
  },
  scoreBadgeText: {
    color: THEME.colors.gold,
    fontSize: 12,
    fontWeight: '800',
  },
  progressBarBg: {
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 14,
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  provenancePillRow: {
    marginBottom: 12,
  },
  provenanceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: THEME.radius.full,
    borderWidth: 1,
  },
  badgeVerified: {
    backgroundColor: 'rgba(0, 210, 255, 0.1)',
    borderColor: 'rgba(0, 210, 255, 0.3)',
  },
  badgeOfficial: {
    backgroundColor: 'rgba(255, 215, 0, 0.1)',
    borderColor: 'rgba(255, 215, 0, 0.3)',
  },
  badgeAI: {
    backgroundColor: 'rgba(217, 70, 239, 0.1)',
    borderColor: 'rgba(217, 70, 239, 0.3)',
  },
  provenanceBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
  },
  questionCard: {
    marginBottom: 18,
  },
  questionStem: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    lineHeight: 24,
  },
  optionsList: {
    gap: 12,
    marginBottom: 18,
  },
  optionTouch: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.colors.backgroundElevated,
    borderRadius: THEME.radius.md,
    borderWidth: 1.5,
    padding: THEME.spacing.md,
  },
  letterBadge: {
    width: 30,
    height: 30,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  letterText: {
    fontSize: 14,
    fontWeight: '800',
  },
  optionText: {
    flex: 1,
    fontSize: 14,
    color: '#FFFFFF',
    lineHeight: 20,
  },
  explanationCard: {
    marginBottom: 20,
  },
  explanationHeader: {
    marginBottom: 8,
  },
  statusBadgeGreen: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusBadgeTextGreen: {
    color: THEME.colors.success,
    fontWeight: '800',
    fontSize: 14,
  },
  statusBadgeRed: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusBadgeTextRed: {
    color: THEME.colors.error,
    fontWeight: '800',
    fontSize: 14,
  },
  funTutorRoast: {
    backgroundColor: 'rgba(255, 215, 0, 0.08)',
    borderLeftWidth: 3,
    borderLeftColor: '#FFD700',
    borderRadius: 8,
    padding: 10,
    marginVertical: 10,
  },
  funTutorRoastText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFD700',
    fontStyle: 'italic',
  },
  explanationBody: {
    fontSize: 13,
    color: THEME.colors.textPrimary,
    lineHeight: 20,
    marginBottom: 12,
  },
  citationBox: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: THEME.radius.sm,
    padding: 10,
    borderLeftWidth: 3,
    borderLeftColor: THEME.colors.gold,
  },
  citationTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  citationTitle: {
    fontSize: 11,
    fontWeight: '800',
    color: THEME.colors.gold,
  },
  citationQuote: {
    fontSize: 12,
    color: THEME.colors.textSecondary,
    fontStyle: 'italic',
    lineHeight: 18,
  },
  bottomActions: {
    marginTop: 8,
  },
  resultsContainer: {
    flex: 1,
    justifyContent: 'center',
    padding: THEME.spacing.lg,
  },
  resultsCard: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  resultsCrownBadge: {
    marginBottom: 12,
  },
  resultsTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  resultsSubtitle: {
    fontSize: 14,
    color: THEME.colors.textSecondary,
    marginTop: 4,
  },
  scoreCircle: {
    marginVertical: 24,
    alignItems: 'center',
  },
  scoreNumber: {
    fontSize: 54,
    fontWeight: '900',
    color: THEME.colors.gold,
    letterSpacing: -1,
  },
  scoreDetail: {
    fontSize: 14,
    color: THEME.colors.textSecondary,
    marginTop: 4,
  },
  provenanceNote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(0, 210, 255, 0.08)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: THEME.radius.md,
    borderWidth: 1,
    borderColor: 'rgba(0, 210, 255, 0.2)',
    marginHorizontal: 10,
    marginBottom: 24,
  },
  provenanceText: {
    flex: 1,
    fontSize: 11,
    color: THEME.colors.primary,
    lineHeight: 16,
  },
  resultActions: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
});
