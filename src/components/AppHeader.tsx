import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Sparkles, Bell, BookOpen, Bot, CheckSquare, Trophy, Settings, Shield } from 'lucide-react-native';
import { THEME } from '../theme';
import { useAppTheme } from '../theme/ThemeContext';

interface HeaderProps {
  studentName?: string;
  universityCode?: string;
  onNotificationsPress?: () => void;
  onSettingsPress?: () => void;
  onProfilePress?: () => void;
  streakDays?: number;
}

export const AppHeader: React.FC<HeaderProps> = ({
  studentName = 'Tekalign (Senior)',
  universityCode = 'AAU IT',
  onNotificationsPress,
  onSettingsPress,
  onProfilePress,
  streakDays = 14,
}) => {
  const { t, palette } = useAppTheme();

  const crownPulse = useRef(new Animated.Value(1)).current;
  const streakBounce = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // 1. Subtle glowing pulse for the crown avatar
    Animated.loop(
      Animated.sequence([
        Animated.timing(crownPulse, {
          toValue: 1.08,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(crownPulse, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // 2. Micro bounce for streak badge
    Animated.loop(
      Animated.sequence([
        Animated.timing(streakBounce, {
          toValue: -2,
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(streakBounce, {
          toValue: 0,
          duration: 1200,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.headerWrapper}>
        {/* Subtle Ethiopian Tri-color ribbon indicator at top edge */}
        <View style={styles.heritageRibbon}>
          <View style={[styles.ribbonBand, { backgroundColor: THEME.colors.heritageGreen }]} />
          <View style={[styles.ribbonBand, { backgroundColor: THEME.colors.heritageYellow }]} />
          <View style={[styles.ribbonBand, { backgroundColor: THEME.colors.heritageRed }]} />
        </View>

        <View style={styles.headerRow}>
          {/* Left: Brand / Avatar info */}
          <TouchableOpacity style={styles.profileSection} activeOpacity={0.8} onPress={onProfilePress}>
            <Animated.View style={[styles.crownGlowAvatar, { borderColor: palette.primary, backgroundColor: palette.badgeBg, transform: [{ scale: crownPulse }] }]}>
              <LinearGradient
                colors={palette.gradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.avatarGradient}
              >
                <Text style={styles.avatarText}>👑</Text>
              </LinearGradient>
            </Animated.View>
            <View style={styles.userInfo}>
              <View style={styles.brandTitleRow}>
                <Text style={styles.brandTitle}>ExitBoss</Text>
                <Text style={[styles.brandAITag, { color: palette.primary }]}>AI</Text>
              </View>
              <Text style={styles.universitySubtext}>{universityCode} • {studentName}</Text>
            </View>
          </TouchableOpacity>

          {/* Right: Readiness Streak & Action Icons (Notification + Top Settings Button) */}
          <View style={styles.actionsRow}>
            <Animated.View style={[styles.streakBadge, { borderColor: palette.primary, transform: [{ translateY: streakBounce }] }]}>
              <Sparkles size={13} color={palette.primary} />
              <Text style={[styles.streakText, { color: palette.primary }]}>{t.streakDays}</Text>
            </Animated.View>
            
            {/* Notification Button */}
            <TouchableOpacity style={styles.iconButton} onPress={onNotificationsPress || onSettingsPress}>
              <Bell size={17} color={THEME.colors.textSecondary} />
              <View style={[styles.notificationDot, { backgroundColor: palette.primary }]} />
            </TouchableOpacity>

            {/* Settings Button on the top side of the app next to notification! */}
            <TouchableOpacity style={styles.iconButton} onPress={onSettingsPress}>
              <Settings size={17} color={palette.primary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* 4 Pillars Banner: Learn • Ask AI • Practice • Pass */}
        <View style={styles.pillarBanner}>
          <View style={styles.pillarItem}>
            <BookOpen size={13} color={palette.primary} />
            <Text style={styles.pillarText}>{t.library}</Text>
          </View>
          <Text style={styles.pillarDot}>•</Text>
          <View style={styles.pillarItem}>
            <Bot size={13} color={THEME.colors.accentMagenta} />
            <Text style={styles.pillarText}>{t.aiTutor}</Text>
          </View>
          <Text style={styles.pillarDot}>•</Text>
          <View style={styles.pillarItem}>
            <CheckSquare size={13} color={THEME.colors.success} />
            <Text style={styles.pillarText}>{t.practice}</Text>
          </View>
          <Text style={styles.pillarDot}>•</Text>
          <View style={styles.pillarItem}>
            <Trophy size={13} color={THEME.colors.gold} />
            <Text style={styles.pillarText}>{t.cards}</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: THEME.colors.backgroundSecondary,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.06)',
    paddingTop: 8,
    paddingBottom: 10,
    paddingHorizontal: THEME.spacing.lg,
    alignItems: 'center',
    width: '100%',
  },
  headerWrapper: {
    width: '100%',
    maxWidth: 1200,
  },
  heritageRibbon: {
    flexDirection: 'row',
    height: 3,
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: 8,
    opacity: 0.85,
  },
  ribbonBand: {
    flex: 1,
    height: '100%',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  crownGlowAvatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    padding: 2,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarGradient: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 18,
  },
  userInfo: {
    marginLeft: 10,
  },
  brandTitleRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  brandTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  brandAITag: {
    fontSize: 14,
    fontWeight: '900',
    marginLeft: 4,
  },
  universitySubtext: {
    fontSize: 11,
    color: THEME.colors.textSecondary,
    fontWeight: '500',
    marginTop: 1,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    paddingHorizontal: 7,
    paddingVertical: 5,
    borderRadius: THEME.radius.full,
    gap: 3,
  },
  streakText: {
    fontSize: 10.5,
    fontWeight: '700',
  },
  iconButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  notificationDot: {
    position: 'absolute',
    top: 7,
    right: 7,
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  pillarBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginTop: 10,
    paddingVertical: 6,
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
    borderRadius: THEME.radius.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  pillarItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  pillarText: {
    fontSize: 11,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
  },
  pillarDot: {
    color: THEME.colors.textMuted,
    fontSize: 10,
  },
});
