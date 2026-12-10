import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Layers,
  Sparkles,
  BookOpen,
  RotateCw,
  CheckCircle,
  XCircle,
  ChevronRight,
  Flame,
} from 'lucide-react-native';
import { THEME } from '../theme';
import { GlassCard } from '../components/GlassCard';
import { GlowButton } from '../components/GlowButton';
import { SAMPLE_FLASHCARDS } from '../data/academicCatalog';

export const FlashcardsScreen: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [masteredCount, setMasteredCount] = useState(0);

  const currentCard = SAMPLE_FLASHCARDS[currentIndex];

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleNext = (mastered: boolean) => {
    if (mastered) {
      setMasteredCount((prev) => prev + 1);
    }
    setIsFlipped(false);
    if (currentIndex + 1 < SAMPLE_FLASHCARDS.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setCurrentIndex(0); // Loop back for spaced repetition
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.headerRow}>
        <View style={styles.headerIcon}>
          <Layers size={18} color={THEME.colors.accentMagenta} />
        </View>
        <View style={{ flex: 1, marginLeft: 10 }}>
          <Text style={styles.screenTitle}>AI Active Recall Flashcards</Text>
          <Text style={styles.screenSubtitle}>
            Spaced Repetition • Card {currentIndex + 1} of {SAMPLE_FLASHCARDS.length}
          </Text>
        </View>
        <View style={styles.streakBadge}>
          <Flame size={14} color={THEME.colors.gold} />
          <Text style={styles.streakText}>{masteredCount} Mastered</Text>
        </View>
      </View>

      {/* Main Flashcard View */}
      <TouchableOpacity activeOpacity={0.9} onPress={handleFlip}>
        <GlassCard
          variant={isFlipped ? 'purpleAccent' : 'glowCyan'}
          style={styles.cardContainer}
        >
          <View style={styles.cardHeader}>
            <View style={styles.subjectPill}>
              <Text style={styles.subjectText}>{currentCard.subject}</Text>
            </View>
            <View style={styles.difficultyPill}>
              <Text style={styles.difficultyText}>{currentCard.difficulty.toUpperCase()}</Text>
            </View>
          </View>

          <View style={styles.cardBody}>
            <Text style={styles.cardPromptLabel}>
              {isFlipped ? 'MODEL ANSWER & EXPLANATION:' : 'ACTIVE RECALL PROMPT:'}
            </Text>
            <Text style={[styles.cardText, isFlipped && styles.answerText]}>
              {isFlipped ? currentCard.answer : currentCard.question}
            </Text>
          </View>

          <View style={styles.cardFooter}>
            <View style={styles.citationRow}>
              <BookOpen size={12} color={THEME.colors.gold} />
              <Text style={styles.citationText}>
                {currentCard.sourceDoc} (p. {currentCard.page})
              </Text>
            </View>
            <View style={styles.tapToFlipRow}>
              <RotateCw size={12} color={THEME.colors.primary} />
              <Text style={styles.tapToFlipText}>
                {isFlipped ? 'Tap to view prompt' : 'Tap to flip & reveal'}
              </Text>
            </View>
          </View>
        </GlassCard>
      </TouchableOpacity>

      {/* Review Grade Controls (SM-2 Spaced Repetition Buttons) */}
      <View style={styles.reviewControls}>
        <TouchableOpacity
          style={[styles.rateButton, styles.hardBtn]}
          onPress={() => handleNext(false)}
        >
          <XCircle size={18} color={THEME.colors.error} />
          <Text style={[styles.rateBtnText, { color: THEME.colors.error }]}>Needs Review</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.rateButton, styles.easyBtn]}
          onPress={() => handleNext(true)}
        >
          <CheckCircle size={18} color={THEME.colors.success} />
          <Text style={[styles.rateBtnText, { color: THEME.colors.success }]}>Mastered (Easy)</Text>
        </TouchableOpacity>
      </View>

      {/* Quick Summary of Upcoming Decks */}
      <Text style={styles.deckSectionLabel}>Course Flashcard Decks</Text>
      <GlassCard style={styles.deckItem}>
        <View style={styles.deckRow}>
          <Text style={styles.deckTitle}>Computer Networks (OSI & Subnetting)</Text>
          <Text style={styles.deckCount}>34 Cards</Text>
        </View>
      </GlassCard>
      <GlassCard style={styles.deckItem}>
        <View style={styles.deckRow}>
          <Text style={styles.deckTitle}>Software Architecture Patterns</Text>
          <Text style={styles.deckCount}>28 Cards</Text>
        </View>
      </GlassCard>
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
    maxWidth: 720,
    alignSelf: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: 'rgba(217, 70, 239, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  screenTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  screenSubtitle: {
    fontSize: 11,
    color: THEME.colors.textSecondary,
    marginTop: 2,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255, 215, 0, 0.12)',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: THEME.radius.full,
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.3)',
  },
  streakText: {
    fontSize: 11,
    fontWeight: '800',
    color: THEME.colors.gold,
  },
  cardContainer: {
    minHeight: 280,
    justifyContent: 'space-between',
    padding: THEME.spacing.xl,
    marginBottom: 20,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  subjectPill: {
    backgroundColor: 'rgba(0, 210, 255, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
  },
  subjectText: {
    fontSize: 11,
    fontWeight: '700',
    color: THEME.colors.primary,
  },
  difficultyPill: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  difficultyText: {
    fontSize: 10,
    fontWeight: '700',
    color: THEME.colors.textSecondary,
  },
  cardBody: {
    marginVertical: 24,
  },
  cardPromptLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: THEME.colors.textMuted,
    letterSpacing: 0.5,
    marginBottom: 10,
  },
  cardText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    lineHeight: 26,
  },
  answerText: {
    color: '#A7F3D0',
    fontSize: 16,
    lineHeight: 24,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.08)',
    paddingTop: 12,
  },
  citationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  citationText: {
    fontSize: 11,
    color: THEME.colors.gold,
    fontWeight: '600',
  },
  tapToFlipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  tapToFlipText: {
    fontSize: 11,
    color: THEME.colors.primary,
    fontWeight: '600',
  },
  reviewControls: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  rateButton: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: THEME.radius.md,
    borderWidth: 1.5,
  },
  hardBtn: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderColor: 'rgba(239, 68, 68, 0.3)',
  },
  easyBtn: {
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    borderColor: 'rgba(16, 185, 129, 0.3)',
  },
  rateBtnText: {
    fontSize: 13,
    fontWeight: '700',
  },
  deckSectionLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: THEME.colors.textSecondary,
    marginBottom: 10,
    textTransform: 'uppercase',
  },
  deckItem: {
    marginBottom: 8,
  },
  deckRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  deckTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  deckCount: {
    fontSize: 11,
    color: THEME.colors.primary,
    fontWeight: '700',
  },
});
