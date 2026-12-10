import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  User,
  GraduationCap,
  Globe,
  ShieldCheck,
  Check,
  Layers,
  Award,
  BookMarked,
  Sparkles,
  ChevronRight,
  LogOut,
} from 'lucide-react-native';
import { THEME } from '../theme';
import { GlassCard } from '../components/GlassCard';
import { GlowButton } from '../components/GlowButton';
import { UNIVERSITIES, PROGRAMS } from '../data/mockData';

export const ProfileScreen: React.FC = () => {
  const [selectedLanguage, setSelectedLanguage] = useState<'en' | 'am' | 'om'>('en');
  const [selectedUniversity, setSelectedUniversity] = useState('aau');
  const [selectedProgram, setSelectedProgram] = useState('cs');
  const [offlineSyncEnabled, setOfflineSyncEnabled] = useState(true);
  const [ragGroundingStrict, setRagGroundingStrict] = useState(true);

  const currentUni = UNIVERSITIES.find((u) => u.id === selectedUniversity);
  const currentProg = PROGRAMS.find((p) => p.id === selectedProgram);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Student Profile Card */}
      <GlassCard variant="glowGold" style={styles.userCard}>
        <View style={styles.userCardRow}>
          <View style={styles.userAvatar}>
            <LinearGradient
              colors={THEME.colors.gradientGold}
              style={styles.avatarInner}
            >
              <Text style={styles.avatarCrown}>👑</Text>
            </LinearGradient>
          </View>
          <View style={styles.userMeta}>
            <Text style={styles.userName}>Tekalign (Senior Class 2026)</Text>
            <Text style={styles.userRole}>Candidate for National Exit Exam</Text>
            <View style={styles.universityBadge}>
              <GraduationCap size={12} color={THEME.colors.gold} />
              <Text style={styles.universityBadgeText}>
                {currentUni?.name} ({currentUni?.code})
              </Text>
            </View>
          </View>
        </View>
      </GlassCard>

      {/* Multilingual Localization (English, Amharic, Afaan Oromo) */}
      <View style={styles.sectionHeader}>
        <Globe size={16} color={THEME.colors.primary} />
        <Text style={styles.sectionTitle}>Interface Language (ቋንቋ / Afaan)</Text>
      </View>

      <View style={styles.langSelectorRow}>
        <TouchableOpacity
          style={[
            styles.langCard,
            selectedLanguage === 'en' && styles.langCardSelected,
          ]}
          onPress={() => setSelectedLanguage('en')}
        >
          <Text style={styles.langName}>English</Text>
          <Text style={styles.langSubtitle}>Official Technical</Text>
          {selectedLanguage === 'en' && (
            <View style={styles.checkIcon}>
              <Check size={14} color={THEME.colors.primary} />
            </View>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.langCard,
            selectedLanguage === 'am' && styles.langCardSelected,
          ]}
          onPress={() => setSelectedLanguage('am')}
        >
          <Text style={styles.langName}>አማርኛ</Text>
          <Text style={styles.langSubtitle}>Amharic Explanations</Text>
          {selectedLanguage === 'am' && (
            <View style={styles.checkIcon}>
              <Check size={14} color={THEME.colors.primary} />
            </View>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.langCard,
            selectedLanguage === 'om' && styles.langCardSelected,
          ]}
          onPress={() => setSelectedLanguage('om')}
        >
          <Text style={styles.langName}>Afaan Oromoo</Text>
          <Text style={styles.langSubtitle}>Ibsa Oromiffaa</Text>
          {selectedLanguage === 'om' && (
            <View style={styles.checkIcon}>
              <Check size={14} color={THEME.colors.primary} />
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* University & Degree Program Config (SRS FR-ACAD) */}
      <View style={styles.sectionHeader}>
        <Layers size={16} color={THEME.colors.gold} />
        <Text style={styles.sectionTitle}>Curriculum & Degree Program</Text>
      </View>

      <GlassCard style={styles.academicCard}>
        <View style={styles.academicRow}>
          <Text style={styles.academicLabel}>Degree Program</Text>
          <Text style={styles.academicValue}>{currentProg?.name}</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.academicRow}>
          <Text style={styles.academicLabel}>Curriculum Standard</Text>
          <Text style={styles.academicValue}>{currentProg?.curriculumVersion}</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.academicRow}>
          <Text style={styles.academicLabel}>College / Faculty</Text>
          <Text style={styles.academicValue}>{currentProg?.college}</Text>
        </View>
      </GlassCard>

      {/* Trust, Security & RAG Safety Settings */}
      <View style={styles.sectionHeader}>
        <ShieldCheck size={16} color={THEME.colors.success} />
        <Text style={styles.sectionTitle}>Trust, Citations & AI Quality</Text>
      </View>

      <GlassCard style={styles.toggleCard}>
        <View style={styles.toggleRow}>
          <View style={styles.toggleInfo}>
            <Text style={styles.toggleTitle}>Strict Sourced Citations Only</Text>
            <Text style={styles.toggleDesc}>
              Model refuses to speculate if no document evidence is found.
            </Text>
          </View>
          <Switch
            value={ragGroundingStrict}
            onValueChange={setRagGroundingStrict}
            trackColor={{ false: '#334155', true: THEME.colors.primary }}
            thumbColor="#FFFFFF"
          />
        </View>
        <View style={styles.divider} />
        <View style={styles.toggleRow}>
          <View style={styles.toggleInfo}>
            <Text style={styles.toggleTitle}>Offline Question Bank Sync</Text>
            <Text style={styles.toggleDesc}>
              Allows taking saved mock exams without active internet.
            </Text>
          </View>
          <Switch
            value={offlineSyncEnabled}
            onValueChange={setOfflineSyncEnabled}
            trackColor={{ false: '#334155', true: THEME.colors.success }}
            thumbColor="#FFFFFF"
          />
        </View>
      </GlassCard>

      {/* Slogan Banner */}
      <View style={styles.sloganCard}>
        <LinearGradient
          colors={THEME.colors.gradientPrimary}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.sloganGradient}
        >
          <Text style={styles.sloganHeading}>OWN YOUR EXIT EXAM!</Text>
          <Text style={styles.sloganSub}>
            ExitBoss AI • Dedicated to Ethiopian Higher Education Excellence
          </Text>
        </LinearGradient>
      </View>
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
  },
  userCard: {
    marginBottom: THEME.spacing.xl,
  },
  userCardRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    padding: 3,
    backgroundColor: 'rgba(255, 215, 0, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarInner: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarCrown: {
    fontSize: 26,
  },
  userMeta: {
    marginLeft: 14,
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  userRole: {
    fontSize: 12,
    color: THEME.colors.textSecondary,
    marginTop: 2,
  },
  universityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 6,
  },
  universityBadgeText: {
    fontSize: 11,
    color: THEME.colors.gold,
    fontWeight: '700',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  langSelectorRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: THEME.spacing.xl,
  },
  langCard: {
    flex: 1,
    backgroundColor: THEME.colors.backgroundElevated,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: THEME.radius.md,
    padding: 12,
    position: 'relative',
  },
  langCardSelected: {
    borderColor: THEME.colors.primary,
    backgroundColor: 'rgba(0, 210, 255, 0.08)',
  },
  langName: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  langSubtitle: {
    fontSize: 10,
    color: THEME.colors.textSecondary,
    marginTop: 4,
  },
  checkIcon: {
    position: 'absolute',
    top: 8,
    right: 8,
  },
  academicCard: {
    marginBottom: THEME.spacing.xl,
  },
  academicRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  academicLabel: {
    fontSize: 12,
    color: THEME.colors.textSecondary,
  },
  academicValue: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
    maxWidth: '65%',
    textAlign: 'right',
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    marginVertical: 10,
  },
  toggleCard: {
    marginBottom: THEME.spacing.xl,
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  toggleInfo: {
    flex: 1,
  },
  toggleTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  toggleDesc: {
    fontSize: 11,
    color: THEME.colors.textSecondary,
    marginTop: 2,
    lineHeight: 16,
  },
  sloganCard: {
    borderRadius: THEME.radius.lg,
    overflow: 'hidden',
    marginTop: 10,
    marginBottom: 20,
  },
  sloganGradient: {
    padding: 18,
    alignItems: 'center',
  },
  sloganHeading: {
    fontSize: 18,
    fontWeight: '900',
    color: '#070B19',
    letterSpacing: 1,
  },
  sloganSub: {
    fontSize: 11,
    color: '#070B19',
    fontWeight: '600',
    marginTop: 4,
  },
});
