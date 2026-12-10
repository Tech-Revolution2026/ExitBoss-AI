import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Dimensions,
} from 'react-native';
import {
  Palette,
  Type,
  Globe,
  Sparkles,
  Check,
  Sliders,
} from 'lucide-react-native';
import { THEME } from '../theme';
import { GlassCard } from '../components/GlassCard';
import { useAppTheme } from '../theme/ThemeContext';
import { AccentColorKey, FontSizeScaleKey, SupportedLanguage } from '../theme/localization';

const { width } = Dimensions.get('window');

export interface AppCustomizationSettings {
  themeMode: 'dark' | 'midnight' | 'oled';
  accentColor: AccentColorKey;
  fontSizeScale: FontSizeScaleKey;
  language: SupportedLanguage;
  hapticFeedback: boolean;
  offlineSync: boolean;
  highContrast: boolean;
}

export const SettingsScreen: React.FC = () => {
  const { language, accent, fontSize, t, palette, setLanguage, setAccent, setFontSize } = useAppTheme();
  
  const [highContrast, setHighContrast] = useState(false);
  const [offlineSync, setOfflineSync] = useState(true);

  const accentOptions: { id: AccentColorKey; label: string; color: string }[] = [
    { id: 'cyan', label: 'Electric Cyan', color: '#00D2FF' },
    { id: 'gold', label: 'Crown Gold', color: '#FFD700' },
    { id: 'purple', label: 'Cyber Violet', color: '#D946EF' },
    { id: 'green', label: 'Heritage Green', color: '#10B981' },
  ];

  const fontOptions: { id: FontSizeScaleKey; label: string; size: string }[] = [
    { id: 'small', label: 'Compact', size: '13px' },
    { id: 'medium', label: 'Default', size: '15px' },
    { id: 'large', label: 'Comfortable', size: '17px' },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.headerRow}>
        <View style={[styles.headerIconBox, { backgroundColor: palette.badgeBg }]}>
          <Sliders size={20} color={palette.primary} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.headerTitle}>{t.customizationTitle}</Text>
          <Text style={styles.headerSub}>{t.customizationSub}</Text>
        </View>
      </View>

      {/* 1. Brand Accent Color Customizer */}
      <View style={styles.sectionHeader}>
        <Palette size={16} color={palette.primary} />
        <Text style={styles.sectionTitle}>{t.brandAccentTitle}</Text>
      </View>
      <View style={styles.accentGrid}>
        {accentOptions.map((opt) => {
          const isSelected = accent === opt.id;
          return (
            <TouchableOpacity
              key={opt.id}
              style={[
                styles.accentCard,
                isSelected && { borderColor: opt.color, backgroundColor: 'rgba(255, 255, 255, 0.08)' },
              ]}
              onPress={() => setAccent(opt.id)}
            >
              <View style={[styles.colorDot, { backgroundColor: opt.color }]} />
              <Text style={styles.accentLabel}>{opt.label}</Text>
              {isSelected && <Check size={14} color={opt.color} style={{ marginLeft: 'auto' }} />}
            </TouchableOpacity>
          );
        })}
      </View>

      {/* 2. Reading Font Size Control */}
      <View style={styles.sectionHeader}>
        <Type size={16} color={palette.primary} />
        <Text style={styles.sectionTitle}>{t.fontSizeTitle}</Text>
      </View>
      <View style={styles.fontOptionRow}>
        {fontOptions.map((f) => {
          const isSelected = fontSize === f.id;
          return (
            <TouchableOpacity
              key={f.id}
              style={[
                styles.fontCard,
                isSelected && { borderColor: palette.primary, backgroundColor: palette.badgeBg },
              ]}
              onPress={() => setFontSize(f.id)}
            >
              <Text
                style={[
                  styles.fontCardTitle,
                  isSelected && { color: palette.primary },
                ]}
              >
                {f.label}
              </Text>
              <Text style={styles.fontCardSub}>{f.size}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* 3. Language & Localization (English, Amharic, Afaan Oromo) */}
      <View style={styles.sectionHeader}>
        <Globe size={16} color={palette.primary} />
        <Text style={styles.sectionTitle}>{t.languageTitle}</Text>
      </View>
      <GlassCard style={styles.languageBox}>
        <TouchableOpacity
          style={[styles.langRow, language === 'en' && styles.langRowActive]}
          onPress={() => setLanguage('en')}
        >
          <View>
            <Text style={styles.langName}>English (Technical Curriculum)</Text>
            <Text style={styles.langSub}>Default MoE Exit Exam Format</Text>
          </View>
          {language === 'en' && <Check size={18} color={palette.primary} />}
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity
          style={[styles.langRow, language === 'am' && styles.langRowActive]}
          onPress={() => setLanguage('am')}
        >
          <View>
            <Text style={styles.langName}>አማርኛ (Amharic Explanations)</Text>
            <Text style={styles.langSub}>ፅንሰ ሀሳቦችን በአማርኛ ማብራሪያ ይማሩ</Text>
          </View>
          {language === 'am' && <Check size={18} color={palette.primary} />}
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity
          style={[styles.langRow, language === 'om' && styles.langRowActive]}
          onPress={() => setLanguage('om')}
        >
          <View>
            <Text style={styles.langName}>Afaan Oromoo (Oromo Explanations)</Text>
            <Text style={styles.langSub}>Ibsa yaada barnootaa afaan oromootiin</Text>
          </View>
          {language === 'om' && <Check size={18} color={palette.primary} />}
        </TouchableOpacity>
      </GlassCard>

      {/* 4. Display & System Toggles */}
      <View style={styles.sectionHeader}>
        <Sparkles size={16} color={palette.primary} />
        <Text style={styles.sectionTitle}>System Toggles</Text>
      </View>
      <GlassCard style={styles.togglesCard}>
        <View style={styles.toggleRow}>
          <View style={styles.toggleInfo}>
            <Text style={styles.toggleTitle}>{t.highContrastTitle}</Text>
            <Text style={styles.toggleSub}>{t.highContrastSub}</Text>
          </View>
          <Switch
            value={highContrast}
            onValueChange={setHighContrast}
            trackColor={{ false: '#334155', true: palette.primary }}
          />
        </View>

        <View style={styles.divider} />

        <View style={styles.toggleRow}>
          <View style={styles.toggleInfo}>
            <Text style={styles.toggleTitle}>{t.offlineSyncTitle}</Text>
            <Text style={styles.toggleSub}>{t.offlineSyncSub}</Text>
          </View>
          <Switch
            value={offlineSync}
            onValueChange={setOfflineSync}
            trackColor={{ false: '#334155', true: '#10B981' }}
          />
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
    padding: 16,
    paddingBottom: 40,
    width: '100%',
    maxWidth: 800,
    alignSelf: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  headerSub: {
    fontSize: 11,
    color: THEME.colors.textSecondary,
    marginTop: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  accentGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 20,
  },
  accentCard: {
    width: (width - 42) / 2,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.colors.backgroundElevated,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  colorDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    marginRight: 10,
  },
  accentLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  fontOptionRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },
  fontCard: {
    flex: 1,
    backgroundColor: THEME.colors.backgroundElevated,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    paddingVertical: 12,
    alignItems: 'center',
  },
  fontCardTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  fontCardSub: {
    fontSize: 10,
    color: THEME.colors.textSecondary,
    marginTop: 2,
  },
  languageBox: {
    marginBottom: 20,
    padding: 6,
  },
  langRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  langRowActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
  },
  langName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  langSub: {
    fontSize: 11,
    color: THEME.colors.textSecondary,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    marginVertical: 4,
  },
  togglesCard: {
    marginBottom: 20,
    padding: 12,
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
  },
  toggleInfo: {
    flex: 1,
    paddingRight: 10,
  },
  toggleTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  toggleSub: {
    fontSize: 11,
    color: THEME.colors.textSecondary,
    marginTop: 2,
  },
});
