import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Animated,
  StatusBar,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  MessageSquare,
  BookOpen,
  CheckCircle2,
  Target,
  ArrowRight,
  Lightbulb,
} from 'lucide-react-native';
import { THEME } from '../theme';

const { width, height } = Dimensions.get('window');

interface OnboardingStep2Props {
  onContinue: () => void;
}

export const OnboardingAITutorScreen: React.FC<OnboardingStep2Props> = ({
  onContinue,
}) => {
  const bulbGlowAnim = useRef(new Animated.Value(1)).current;
  const pulseButton = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Gentle glowing pulse for the lightbulb idea icon
    const bulbLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(bulbGlowAnim, {
          toValue: 1.18,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(bulbGlowAnim, {
          toValue: 0.95,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    );
    bulbLoop.start();

    // Pulse continue button
    const pulseLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseButton, {
          toValue: 1.03,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(pulseButton, {
          toValue: 0.98,
          duration: 900,
          useNativeDriver: true,
        }),
      ])
    );
    pulseLoop.start();

    return () => {
      bulbLoop.stop();
      pulseLoop.stop();
    };
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      {/* Ethiopian Tricolor curved accent on top left corner */}
      <View style={styles.tricolorFlagCorner}>
        <View style={[styles.flagBand, { backgroundColor: '#009B4D' }]} />
        <View style={[styles.flagBand, { backgroundColor: '#FED100' }]} />
        <View style={[styles.flagBand, { backgroundColor: '#EE2726' }]} />
      </View>

      {/* National Star Emblem on top right corner */}
      <View style={styles.emblemContainer}>
        <Text style={styles.emblemStar}>⭐</Text>
      </View>

      <ScrollView
        style={styles.scrollArea}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Brand Header */}
        <View style={styles.brandHeader}>
          <View style={styles.crownContainer}>
            <Text style={styles.crownEmoji}>👑</Text>
          </View>
          <View style={styles.brandTitleRow}>
            <Text style={styles.brandTitleText}>ExitBoss </Text>
            <Text style={styles.brandAiText}>AI</Text>
          </View>
          <View style={styles.goldBanner}>
            <Text style={styles.goldBannerText}>OWN YOUR EXIT EXAM!</Text>
          </View>
        </View>

        {/* Step Indicator: STEP 2 OF 2 (Full 100% Bar) */}
        <View style={styles.stepSection}>
          <Text style={styles.stepText}>STEP 2 OF 2</Text>
          <View style={styles.stepTrack}>
            <View style={styles.stepFill} />
          </View>
        </View>

        {/* Hero Headline & Subtitle with Lightbulb */}
        <View style={styles.heroSection}>
          <View style={styles.titleWithBulbRow}>
            <Text style={styles.heroTitleMain}>AI Tutor </Text>
            <Animated.View style={{ transform: [{ scale: bulbGlowAnim }] }}>
              <Text style={{ fontSize: 32 }}>💡</Text>
            </Animated.View>
          </View>
          <Text style={styles.heroTitleSub}>
            Get instant <Text style={styles.heroTitleHighlight}>help</Text> from your personal{' '}
            <Text style={styles.heroTitleHighlight}>AI tutor!</Text>
          </Text>

          {/* Sourced Value Prop Box */}
          <View style={styles.quoteCard}>
            <View style={styles.verticalBar} />
            <Text style={styles.quoteText}>
              Ask questions, get clear explanations, and master your studies.
            </Text>
          </View>
        </View>

        {/* 4 Feature Value Tiles (2x2 Grid with Glowing Cyan Borders) */}
        <View style={styles.featuresGrid}>
          {/* Tile 1: Ask Anything */}
          <View style={styles.featureCard}>
            <View style={styles.iconCircleCyan}>
              <MessageSquare size={22} color="#00D2FF" />
            </View>
            <Text style={styles.featureTitle}>Ask Anything</Text>
            <Text style={styles.featureDesc}>Type or speak your questions</Text>
          </View>

          {/* Tile 2: Get Explanations */}
          <View style={styles.featureCard}>
            <View style={styles.iconCircleGold}>
              <BookOpen size={22} color="#FFD700" />
            </View>
            <Text style={styles.featureTitle}>Get Explanations</Text>
            <Text style={styles.featureDesc}>Understand with simple explanations</Text>
          </View>

          {/* Tile 3: Study Smart */}
          <View style={styles.featureCard}>
            <View style={styles.iconCircleGreen}>
              <CheckCircle2 size={22} color="#10B981" />
            </View>
            <Text style={styles.featureTitle}>Study Smart</Text>
            <Text style={styles.featureDesc}>Get personalized study plans</Text>
          </View>

          {/* Tile 4: Prepare Better */}
          <View style={styles.featureCard}>
            <View style={styles.iconCirclePurple}>
              <Target size={22} color="#D946EF" />
            </View>
            <Text style={styles.featureTitle}>Prepare Better</Text>
            <Text style={styles.featureDesc}>Boost your exam readiness</Text>
          </View>
        </View>

        {/* Continue Action Button (Glowing Golden Pill) */}
        <Animated.View style={{ width: '100%', transform: [{ scale: pulseButton }], marginTop: 10 }}>
          <TouchableOpacity
            activeOpacity={0.88}
            onPress={onContinue}
            style={styles.continueButton}
          >
            <LinearGradient
              colors={['#FFE259', '#FFA751']}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
              style={styles.continueGradient}
            >
              <Text style={styles.continueText}>Continue</Text>
              <ArrowRight size={20} color="#1E1B4B" style={{ marginLeft: 6 }} />
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>

        {/* Bottom Motivation Message */}
        <Text style={styles.motivationText}>You're one step closer to success!</Text>

        {/* Subtle Campus Building & Ethiopian Flag Footer Curve */}
        <View style={styles.footerAccent}>
          <View style={styles.footerFlagBandGreen} />
          <View style={styles.footerFlagBandYellow} />
          <View style={styles.footerFlagBandRed} />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#031238',
    position: 'relative',
  },
  tricolorFlagCorner: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 90,
    height: 38,
    flexDirection: 'column',
    opacity: 0.9,
    zIndex: 5,
  },
  flagBand: {
    flex: 1,
  },
  emblemContainer: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 44 : 24,
    right: 20,
    zIndex: 5,
  },
  emblemStar: {
    fontSize: 22,
  },
  scrollArea: {
    flex: 1,
    width: '100%',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 50 : 36,
    paddingBottom: 30,
    alignItems: 'center',
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
  },
  brandHeader: {
    alignItems: 'center',
    marginBottom: 12,
  },
  crownContainer: {
    marginBottom: -4,
  },
  crownEmoji: {
    fontSize: 32,
  },
  brandTitleRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  brandTitleText: {
    fontSize: 26,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  brandAiText: {
    fontSize: 22,
    fontWeight: '900',
    color: '#00D2FF',
  },
  goldBanner: {
    backgroundColor: '#FFD700',
    paddingHorizontal: 16,
    paddingVertical: 3,
    borderRadius: 14,
    marginTop: 4,
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
    elevation: 3,
  },
  goldBannerText: {
    fontSize: 10,
    fontWeight: '900',
    color: '#1E1B4B',
    letterSpacing: 0.8,
  },
  stepSection: {
    alignItems: 'center',
    marginVertical: 12,
    width: '100%',
  },
  stepText: {
    fontSize: 11,
    fontWeight: '800',
    color: 'rgba(255, 255, 255, 0.75)',
    letterSpacing: 0.8,
    marginBottom: 6,
  },
  stepTrack: {
    width: 150,
    height: 5,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  stepFill: {
    width: '100%', // Step 2 of 2 (Complete)
    height: '100%',
    backgroundColor: '#FED100',
    borderRadius: 3,
  },
  heroSection: {
    width: '100%',
    marginTop: 8,
    marginBottom: 16,
  },
  titleWithBulbRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  heroTitleMain: {
    fontSize: 32,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  heroTitleSub: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFFFFF',
    lineHeight: 28,
    marginTop: 4,
  },
  heroTitleHighlight: {
    color: '#FED100',
  },
  quoteCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    paddingLeft: 2,
  },
  verticalBar: {
    width: 3.5,
    height: '100%',
    minHeight: 36,
    backgroundColor: '#FED100',
    borderRadius: 2,
    marginRight: 10,
  },
  quoteText: {
    flex: 1,
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.85)',
    lineHeight: 18,
  },
  featuresGrid: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginVertical: 14,
  },
  featureCard: {
    width: (width - 52) / 2,
    backgroundColor: 'rgba(10, 25, 68, 0.75)',
    borderWidth: 1.5,
    borderColor: 'rgba(0, 210, 255, 0.45)',
    borderRadius: 20,
    padding: 14,
    alignItems: 'center',
    shadowColor: '#00D2FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  iconCircleCyan: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: 'rgba(0, 210, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  iconCircleGold: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: 'rgba(255, 215, 0, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  iconCircleGreen: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  iconCirclePurple: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: 'rgba(217, 70, 239, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  featureTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#FED100',
    textAlign: 'center',
  },
  featureDesc: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.75)',
    textAlign: 'center',
    marginTop: 4,
    lineHeight: 14,
  },
  continueButton: {
    width: '100%',
    height: 52,
    borderRadius: 26,
    overflow: 'hidden',
    shadowColor: '#FED100',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.45,
    shadowRadius: 10,
    elevation: 6,
  },
  continueGradient: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  continueText: {
    fontSize: 16,
    fontWeight: '900',
    color: '#1E1B4B',
    letterSpacing: 0.5,
  },
  motivationText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 12,
    marginBottom: 18,
    textAlign: 'center',
    fontWeight: '600',
  },
  footerAccent: {
    width: width,
    height: 6,
    flexDirection: 'row',
    marginTop: 4,
  },
  footerFlagBandGreen: {
    flex: 1,
    backgroundColor: '#009B4D',
  },
  footerFlagBandYellow: {
    flex: 1,
    backgroundColor: '#FED100',
  },
  footerFlagBandRed: {
    flex: 1,
    backgroundColor: '#EE2726',
  },
});
