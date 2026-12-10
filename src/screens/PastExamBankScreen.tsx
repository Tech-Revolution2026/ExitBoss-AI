import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {
  FileCheck2,
  Calendar,
  Layers,
  Clock,
  ShieldCheck,
  ArrowUpRight,
  Filter,
} from 'lucide-react-native';
import { THEME } from '../theme';
import { GlassCard } from '../components/GlassCard';
import { GlowButton } from '../components/GlowButton';
import { SAMPLE_PAST_PAPERS } from '../data/academicCatalog';

interface PastExamBankScreenProps {
  onStartExam: (paperId: string) => void;
}

export const PastExamBankScreen: React.FC<PastExamBankScreenProps> = ({
  onStartExam,
}) => {
  const [selectedYearFilter, setSelectedYearFilter] = useState<number | 'all'>('all');

  const filteredPapers =
    selectedYearFilter === 'all'
      ? SAMPLE_PAST_PAPERS
      : SAMPLE_PAST_PAPERS.filter((p) => p.year === selectedYearFilter);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.headerRow}>
        <View style={styles.headerIcon}>
          <FileCheck2 size={20} color={THEME.colors.gold} />
        </View>
        <View style={{ flex: 1, marginLeft: 10 }}>
          <Text style={styles.screenTitle}>Past Exit Exam Question Bank</Text>
          <Text style={styles.screenSubtitle}>
            Officially Verified Past Papers & Institutional Simulations
          </Text>
        </View>
      </View>

      {/* Year Filter Chips */}
      <View style={styles.filterSection}>
        <Filter size={14} color={THEME.colors.textMuted} />
        <TouchableOpacity
          style={[styles.filterChip, selectedYearFilter === 'all' && styles.filterChipActive]}
          onPress={() => setSelectedYearFilter('all')}
        >
          <Text style={[styles.filterText, selectedYearFilter === 'all' && styles.filterTextActive]}>
            All Years
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.filterChip, selectedYearFilter === 2025 && styles.filterChipActive]}
          onPress={() => setSelectedYearFilter(2025)}
        >
          <Text style={[styles.filterText, selectedYearFilter === 2025 && styles.filterTextActive]}>
            2025 MoE
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.filterChip, selectedYearFilter === 2024 && styles.filterChipActive]}
          onPress={() => setSelectedYearFilter(2024)}
        >
          <Text style={[styles.filterText, selectedYearFilter === 2024 && styles.filterTextActive]}>
            2024 MoE
          </Text>
        </TouchableOpacity>
      </View>

      {/* Papers List */}
      {filteredPapers.map((paper) => (
        <GlassCard
          key={paper.id}
          variant={paper.provenance === 'MoE Official Past Paper' ? 'glowGold' : 'normal'}
          style={styles.paperCard}
        >
          <View style={styles.provenanceRow}>
            <View
              style={[
                styles.provenancePill,
                paper.provenance === 'MoE Official Past Paper'
                  ? styles.provenanceOfficial
                  : styles.provenanceVerified,
              ]}
            >
              <ShieldCheck size={12} color={paper.provenance === 'MoE Official Past Paper' ? THEME.colors.gold : THEME.colors.primary} />
              <Text
                style={[
                  styles.provenanceText,
                  {
                    color:
                      paper.provenance === 'MoE Official Past Paper'
                        ? THEME.colors.gold
                        : THEME.colors.primary,
                  },
                ]}
              >
                {paper.provenance}
              </Text>
            </View>
            <View style={styles.yearTag}>
              <Calendar size={11} color={THEME.colors.textSecondary} />
              <Text style={styles.yearText}>{paper.year}</Text>
            </View>
          </View>

          <Text style={styles.paperTitle}>{paper.title}</Text>
          <Text style={styles.paperSubtitle}>{paper.courseTitle}</Text>

          <View style={styles.metaRow}>
            <View style={styles.metaBadge}>
              <Layers size={12} color={THEME.colors.textSecondary} />
              <Text style={styles.metaText}>{paper.questionCount} Questions</Text>
            </View>
            <View style={styles.metaBadge}>
              <Clock size={12} color={THEME.colors.textSecondary} />
              <Text style={styles.metaText}>{paper.durationMins} Mins Duration</Text>
            </View>
            <View style={styles.metaBadge}>
              <Text style={styles.metaText}>{paper.programCode}</Text>
            </View>
          </View>

          <View style={styles.cardActions}>
            <GlowButton
              title="Start Full-Length Simulation"
              variant={paper.provenance === 'MoE Official Past Paper' ? 'gold' : 'primary'}
              fullWidth
              icon={<ArrowUpRight size={16} color="#070B19" />}
              onPress={() => onStartExam(paper.id)}
            />
          </View>
        </GlassCard>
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
    maxWidth: 900,
    alignSelf: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 215, 0, 0.15)',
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
  filterSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: THEME.radius.full,
    backgroundColor: THEME.colors.backgroundElevated,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  filterChipActive: {
    borderColor: THEME.colors.gold,
    backgroundColor: 'rgba(255, 215, 0, 0.12)',
  },
  filterText: {
    fontSize: 11,
    fontWeight: '700',
    color: THEME.colors.textSecondary,
  },
  filterTextActive: {
    color: THEME.colors.gold,
  },
  paperCard: {
    marginBottom: 14,
  },
  provenanceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  provenancePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: THEME.radius.sm,
    borderWidth: 1,
  },
  provenanceOfficial: {
    backgroundColor: 'rgba(255, 215, 0, 0.1)',
    borderColor: 'rgba(255, 215, 0, 0.3)',
  },
  provenanceVerified: {
    backgroundColor: 'rgba(0, 210, 255, 0.1)',
    borderColor: 'rgba(0, 210, 255, 0.3)',
  },
  provenanceText: {
    fontSize: 10,
    fontWeight: '800',
  },
  yearTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  yearText: {
    fontSize: 11,
    color: THEME.colors.textSecondary,
  },
  paperTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  paperSubtitle: {
    fontSize: 12,
    color: THEME.colors.textSecondary,
    marginTop: 2,
  },
  metaRow: {
    flexDirection: 'row',
    gap: 10,
    marginVertical: 12,
  },
  metaBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
  },
  metaText: {
    fontSize: 10,
    color: THEME.colors.textSecondary,
  },
  cardActions: {
    marginTop: 4,
  },
});
