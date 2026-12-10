import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  Platform,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Mail,
  Phone,
  Send,
  Link2,          // replaces Linkedin
  Code2,          // replaces Github
  Globe,
  Rss,            // replaces Twitter/X
  Users,
  Copy,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  Award,
  BookOpen,
  Cpu,
  GraduationCap,
  Layers,
  Heart,
} from 'lucide-react-native';
import { THEME } from '../theme';
import { GlassCard } from '../components/GlassCard';
import { useAppTheme } from '../theme/ThemeContext';

const { width } = Dimensions.get('window');

export const AboutScreen: React.FC = () => {
  const { palette } = useAppTheme();

  const handleOpenURL = async (url: string) => {
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        await Linking.openURL(url);
      }
    } catch (err) {
      console.warn('Could not open link:', url);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      {/* Platform & Vision Hero Card */}
      <GlassCard variant="glowGold" style={styles.heroCard}>
        <View style={styles.heroTopRow}>
          <View style={[styles.heroCrownBadge, { backgroundColor: palette.badgeBg }]}>
            <Text style={{ fontSize: 32 }}>👑</Text>
          </View>
          <View style={{ flex: 1, marginLeft: 12 }}>
            <View style={styles.brandTitleRow}>
              <Text style={styles.brandTitle}>ExitBoss</Text>
              <Text style={[styles.brandAi, { color: palette.primary }]}> AI</Text>
            </View>
            <Text style={styles.appSloganText}>OWN YOUR EXIT EXAM!</Text>
            <Text style={styles.versionTag}>Version 1.0.0 (Production Release 2026)</Text>
          </View>
        </View>

        <Text style={styles.visionParagraph}>
          ExitBoss AI is Ethiopia’s premier higher education learning and exit exam preparation platform. Grounded in the official Ministry of Education (MoE) modular harmonized blueprints, it empowers students across all 45+ public universities with verified lecture notes, AI-powered chapter explanations, timed simulations, and diagnostic weak-topic tracking.
        </Text>

        <View style={styles.pillarsHighlight}>
          <View style={styles.pillarMiniItem}>
            <Text style={[styles.pillarMiniText, { color: palette.primary }]}>📚 Learn</Text>
          </View>
          <Text style={styles.pillarMiniDot}>•</Text>
          <View style={styles.pillarMiniItem}>
            <Text style={[styles.pillarMiniText, { color: '#D946EF' }]}>🤖 Ask AI</Text>
          </View>
          <Text style={styles.pillarMiniDot}>•</Text>
          <View style={styles.pillarMiniItem}>
            <Text style={[styles.pillarMiniText, { color: '#10B981' }]}>📝 Practice</Text>
          </View>
          <Text style={styles.pillarMiniDot}>•</Text>
          <View style={styles.pillarMiniItem}>
            <Text style={[styles.pillarMiniText, { color: '#FFD700' }]}>🏆 Pass</Text>
          </View>
        </View>
      </GlassCard>

      {/* Developer Profile Section */}
      <View style={styles.sectionHeaderRow}>
        <Cpu size={18} color={palette.primary} />
        <Text style={styles.sectionHeading}>Lead Developer & Architecture</Text>
      </View>

      <GlassCard style={styles.devCard}>
        <View style={styles.devProfileRow}>
          <LinearGradient
            colors={palette.gradient}
            style={styles.devAvatarGradient}
          >
            <Text style={styles.devAvatarText}>TH</Text>
          </LinearGradient>
          <View style={{ flex: 1, marginLeft: 14 }}>
            <Text style={styles.devName}>Tekalign Haile</Text>
            <Text style={styles.devTitle}>Full-Stack & AI Software Engineer</Text>
            <Text style={styles.devOrg}>Founder, Tech Revolution World</Text>
          </View>
        </View>
      </GlassCard>

      {/* 1. Direct Contact Information */}
      <View style={styles.sectionHeaderRow}>
        <Mail size={18} color={palette.primary} />
        <Text style={styles.sectionHeading}>1. Direct Contact Information</Text>
      </View>

      <View style={styles.cardsContainer}>
        {/* Email */}
        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.contactItem}
          onPress={() => handleOpenURL('mailto:techrevolution2026@gmail.com')}
        >
          <View style={[styles.iconCircle, { backgroundColor: 'rgba(0, 210, 255, 0.12)' }]}>
            <Mail size={18} color="#00D2FF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.itemLabel}>Email</Text>
            <Text style={styles.itemValue}>techrevolution2026@gmail.com</Text>
          </View>
          <View style={styles.actionPill}>
            <Text style={styles.actionPillText}>Send Email</Text>
            <ExternalLink size={12} color="#00D2FF" />
          </View>
        </TouchableOpacity>

        {/* Phone / WhatsApp */}
        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.contactItem}
          onPress={() => handleOpenURL('tel:0977845135')}
        >
          <View style={[styles.iconCircle, { backgroundColor: 'rgba(16, 185, 129, 0.12)' }]}>
            <Phone size={18} color="#10B981" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.itemLabel}>Phone / WhatsApp</Text>
            <Text style={styles.itemValue}>0977845135</Text>
          </View>
          <View style={styles.actionPill}>
            <Text style={styles.actionPillText}>Call / Chat</Text>
            <ExternalLink size={12} color="#10B981" />
          </View>
        </TouchableOpacity>

        {/* Personal Telegram */}
        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.contactItem}
          onPress={() => handleOpenURL('https://t.me/SolutionCoder1')}
        >
          <View style={[styles.iconCircle, { backgroundColor: 'rgba(56, 189, 248, 0.12)' }]}>
            <Send size={18} color="#38BDF8" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.itemLabel}>Personal Telegram</Text>
            <Text style={styles.itemValue}>@SolutionCoder1</Text>
          </View>
          <View style={styles.actionPill}>
            <Text style={styles.actionPillText}>Open</Text>
            <ExternalLink size={12} color="#38BDF8" />
          </View>
        </TouchableOpacity>
      </View>

      {/* 2. Professional Social Media */}
      <View style={styles.sectionHeaderRow}>
        <Link2 size={18} color="#0A66C2" />
        <Text style={styles.sectionHeading}>2. Professional Social Media</Text>
      </View>

      <View style={styles.cardsContainer}>
        {/* LinkedIn */}
        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.contactItem}
          onPress={() => handleOpenURL('https://linkedin.com/in/tekalign-haile-975b573a8')}
        >
          <View style={[styles.iconCircle, { backgroundColor: 'rgba(10, 102, 194, 0.15)' }]}>
            <Link2 size={18} color="#0A66C2" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.itemLabel}>LinkedIn</Text>
            <Text style={styles.itemValue}>linkedin.com/in/tekalign-haile-975b573a8</Text>
            <Text style={styles.itemSubtitle}>Professional networking</Text>
          </View>
          <ExternalLink size={16} color="#0A66C2" />
        </TouchableOpacity>

        {/* GitHub */}
        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.contactItem}
          onPress={() => handleOpenURL('https://github.com/Tech-Revolution2026')}
        >
          <View style={[styles.iconCircle, { backgroundColor: 'rgba(255, 255, 255, 0.1)' }]}>
            <Code2 size={18} color="#FFFFFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.itemLabel}>GitHub</Text>
            <Text style={styles.itemValue}>github.com/Tech-Revolution2026</Text>
            <Text style={styles.itemSubtitle}>Projects and source code</Text>
          </View>
          <ExternalLink size={16} color="#FFFFFF" />
        </TouchableOpacity>

        {/* Personal Portfolio */}
        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.contactItem}
          onPress={() => handleOpenURL('https://solutioncoder.netlify.app')}
        >
          <View style={[styles.iconCircle, { backgroundColor: 'rgba(217, 70, 239, 0.15)' }]}>
            <Globe size={18} color="#D946EF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.itemLabel}>Personal Portfolio</Text>
            <Text style={styles.itemValue}>solutioncoder.netlify.app</Text>
            <Text style={styles.itemSubtitle}>Developer portfolio & showcase</Text>
          </View>
          <ExternalLink size={16} color="#D946EF" />
        </TouchableOpacity>

        {/* X (Twitter) */}
        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.contactItem}
          onPress={() => handleOpenURL('https://x.com/Remote_job360')}
        >
          <View style={[styles.iconCircle, { backgroundColor: 'rgba(29, 155, 240, 0.15)' }]}>
            <Rss size={18} color="#1D9BF0" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.itemLabel}>X (Twitter)</Text>
            <Text style={styles.itemValue}>@Remote_job360</Text>
            <Text style={styles.itemSubtitle}>Updates and tech networking</Text>
          </View>
          <ExternalLink size={16} color="#1D9BF0" />
        </TouchableOpacity>
      </View>

      {/* 3. Tech Revolution Brand & Community */}
      <View style={styles.sectionHeaderRow}>
        <Users size={18} color="#FFD700" />
        <Text style={styles.sectionHeading}>3. Tech Revolution Brand & Community</Text>
      </View>

      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => handleOpenURL('https://t.me/tech_revolution_world')}
        style={styles.communityCard}
      >
        <LinearGradient
          colors={['rgba(30, 58, 138, 0.7)', 'rgba(15, 23, 42, 0.9)']}
          style={styles.communityGradient}
        >
          <View style={styles.communityHeader}>
            <View style={styles.communityBadge}>
              <Text style={{ fontSize: 24 }}>🚀</Text>
            </View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.communityTitle}>Tech Revolution Telegram Channel</Text>
              <Text style={styles.communityLink}>t.me/tech_revolution_world</Text>
            </View>
            <ExternalLink size={18} color="#00D2FF" />
          </View>
          <Text style={styles.communityDesc}>
            Remote jobs, programming tutorials, AI engineering, technology breakthroughs, and global career opportunities for African developers.
          </Text>
        </LinearGradient>
      </TouchableOpacity>

      {/* Platform Architecture & Educational Mission Note */}
      <View style={styles.systemNoteCard}>
        <View style={styles.systemNoteHeader}>
          <ShieldCheck size={16} color="#10B981" />
          <Text style={styles.systemNoteTitle}>Official Academic Standards & Compliance</Text>
        </View>
        <Text style={styles.systemNoteBody}>
          Built specifically for the Ethiopian higher education ecosystem with support for English, Amharic (አማርኛ), and Afaan Oromo, incorporating 45+ public universities across Engineering, Health, Business, Law, Natural Sciences, Agriculture, and Social Sciences.
        </Text>
      </View>

      {/* Footer */}
      <View style={styles.footerRow}>
        <Text style={styles.footerText}>Crafted with </Text>
        <Heart size={14} color="#EF4444" fill="#EF4444" />
        <Text style={styles.footerText}> by Tekalign Haile • Tech Revolution World 2026</Text>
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
    padding: 16,
    paddingBottom: 40,
    width: '100%',
    maxWidth: 840,
    alignSelf: 'center',
  },
  heroCard: {
    marginBottom: 20,
    padding: 18,
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  heroCrownBadge: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
  },
  brandTitleRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  brandTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  brandAi: {
    fontSize: 18,
    fontWeight: '900',
  },
  appSloganText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#FFD700',
    letterSpacing: 0.5,
    marginTop: 2,
  },
  versionTag: {
    fontSize: 10,
    color: THEME.colors.textSecondary,
    marginTop: 2,
  },
  visionParagraph: {
    fontSize: 12.5,
    color: '#E2E8F0',
    lineHeight: 19,
    marginBottom: 14,
  },
  pillarsHighlight: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 10,
  },
  pillarMiniItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pillarMiniText: {
    fontSize: 11,
    fontWeight: '800',
  },
  pillarMiniDot: {
    color: THEME.colors.textMuted,
    fontSize: 10,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 14,
    marginBottom: 10,
  },
  sectionHeading: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  devCard: {
    marginBottom: 16,
    padding: 14,
  },
  devProfileRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  devAvatarGradient: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  devAvatarText: {
    fontSize: 18,
    fontWeight: '900',
    color: '#070B19',
  },
  devName: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  devTitle: {
    fontSize: 12,
    color: THEME.colors.primary,
    fontWeight: '600',
    marginTop: 2,
  },
  devOrg: {
    fontSize: 11,
    color: THEME.colors.textSecondary,
    marginTop: 2,
  },
  cardsContainer: {
    gap: 10,
    marginBottom: 18,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.colors.backgroundElevated,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    padding: 12,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  itemLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: THEME.colors.textSecondary,
    textTransform: 'uppercase',
  },
  itemValue: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: 2,
  },
  itemSubtitle: {
    fontSize: 11,
    color: THEME.colors.textMuted,
    marginTop: 2,
  },
  actionPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  actionPillText: {
    fontSize: 11,
    color: '#E2E8F0',
    fontWeight: '600',
  },
  communityCard: {
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(0, 210, 255, 0.3)',
    marginBottom: 20,
  },
  communityGradient: {
    padding: 16,
  },
  communityHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  communityBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0, 210, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  communityTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  communityLink: {
    fontSize: 12,
    fontWeight: '700',
    color: '#00D2FF',
    marginTop: 2,
  },
  communityDesc: {
    fontSize: 12,
    color: '#CBD5E1',
    lineHeight: 18,
  },
  systemNoteCard: {
    backgroundColor: 'rgba(16, 185, 129, 0.08)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.25)',
    padding: 14,
    marginBottom: 20,
  },
  systemNoteHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  systemNoteTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: '#10B981',
  },
  systemNoteBody: {
    fontSize: 11,
    color: '#E2E8F0',
    lineHeight: 16,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 20,
  },
  footerText: {
    fontSize: 11,
    color: THEME.colors.textMuted,
    fontWeight: '500',
  },
});
