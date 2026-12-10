import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {
  FolderTree,
  ChevronRight,
  BookOpen,
  Award,
  Layers,
  GraduationCap,
  Sparkles,
} from 'lucide-react-native';
import { THEME } from '../theme';
import { GlassCard } from '../components/GlassCard';
import { ETHIOPIAN_COLLEGES_CATALOG } from '../data/academicCatalog';

interface AcademicCatalogScreenProps {
  onSelectCourse: (courseCode: string) => void;
}

export const AcademicCatalogScreen: React.FC<AcademicCatalogScreenProps> = ({
  onSelectCourse,
}) => {
  const [selectedCollegeId, setSelectedCollegeId] = useState<string>('col-eng');
  const [selectedDeptId, setSelectedDeptId] = useState<string>('dept-se');

  const selectedCollege = ETHIOPIAN_COLLEGES_CATALOG.find((c) => c.id === selectedCollegeId);
  const selectedDept = selectedCollege?.departments.find((d) => d.id === selectedDeptId);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Taxonomy Header */}
      <View style={styles.headerRow}>
        <FolderTree size={20} color={THEME.colors.primary} />
        <View style={styles.headerTexts}>
          <Text style={styles.title}>Ethiopian Academic Catalog</Text>
          <Text style={styles.subtitle}>
            Hierarchical MoE Curriculum & Exit Exam Blueprint Explorer
          </Text>
        </View>
      </View>

      {/* College Category Horizontal Selector */}
      <Text style={styles.sectionLabel}>Select College / Faculty Category</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.collegeChips}>
        {ETHIOPIAN_COLLEGES_CATALOG.map((college) => {
          const isSelected = college.id === selectedCollegeId;
          return (
            <TouchableOpacity
              key={college.id}
              activeOpacity={0.8}
              onPress={() => {
                setSelectedCollegeId(college.id);
                if (college.departments.length > 0) {
                  setSelectedDeptId(college.departments[0].id);
                }
              }}
              style={[styles.collegeChip, isSelected && styles.collegeChipActive]}
            >
              <Text style={[styles.collegeChipText, isSelected && styles.collegeChipTextActive]}>
                {college.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Department Breakdown */}
      {selectedCollege && selectedCollege.departments.length > 0 ? (
        <>
          <Text style={styles.sectionLabel}>
            Departments in {selectedCollege.code} ({selectedCollege.departments.length})
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.deptChips}>
            {selectedCollege.departments.map((dept) => {
              const isSelected = dept.id === selectedDeptId;
              return (
                <TouchableOpacity
                  key={dept.id}
                  onPress={() => setSelectedDeptId(dept.id)}
                  style={[styles.deptChip, isSelected && styles.deptChipActive]}
                >
                  <Text style={[styles.deptChipText, isSelected && styles.deptChipTextActive]}>
                    {dept.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </>
      ) : (
        <GlassCard style={{ marginVertical: 14 }}>
          <Text style={{ color: THEME.colors.textMuted, textAlign: 'center' }}>
            No departments configured yet for this college.
          </Text>
        </GlassCard>
      )}

      {/* Programs and Exit Blueprint Core Courses */}
      {selectedDept && selectedDept.programs.length > 0 && (
        <View style={styles.programSection}>
          {selectedDept.programs.map((prog) => (
            <View key={prog.id} style={styles.programBlock}>
              <View style={styles.programHeader}>
                <GraduationCap size={18} color={THEME.colors.gold} />
                <View style={{ flex: 1, marginLeft: 8 }}>
                  <Text style={styles.programName}>{prog.name}</Text>
                  <Text style={styles.curriculumTag}>
                    {prog.curriculumVersion} • {prog.degreeType}
                  </Text>
                </View>
                {prog.exitExamEligible && (
                  <View style={styles.eligibleBadge}>
                    <Text style={styles.eligibleText}>Exit Exam Required</Text>
                  </View>
                )}
              </View>

              {/* Core Courses List */}
              <Text style={[styles.sectionLabel, { marginTop: 14 }]}>
                Core Exit Examination Courses & Weighting:
              </Text>
              {prog.courses.map((course) => (
                <TouchableOpacity
                  key={course.id}
                  activeOpacity={0.8}
                  onPress={() => onSelectCourse(course.code)}
                >
                  <GlassCard style={styles.courseCard} variant="glowCyan">
                    <View style={styles.courseRow}>
                      <View style={styles.courseMain}>
                        <View style={styles.courseCodeBadge}>
                          <Text style={styles.courseCodeText}>{course.code}</Text>
                        </View>
                        <Text style={styles.courseTitle}>{course.title}</Text>
                        <Text style={styles.courseMeta}>
                          Year {course.yearLevel}, Sem {course.semester} • {course.creditHours} Credit Hrs
                        </Text>
                      </View>
                      <View style={styles.weightBadge}>
                        <Award size={12} color={THEME.colors.gold} />
                        <Text style={styles.weightText}>{course.blueprintWeightPercent}%</Text>
                      </View>
                    </View>

                    {/* Chapter & Topic Hierarchy Preview */}
                    {course.chapters.length > 0 && (
                      <View style={styles.chapterPreview}>
                        <Text style={styles.chapterTitle}>
                          Unit 1: {course.chapters[0].title}
                        </Text>
                        {course.chapters[0].topics.map((top) => (
                          <View key={top.id} style={styles.topicRow}>
                            <ChevronRight size={12} color={THEME.colors.primary} />
                            <Text style={styles.topicName}>{top.title}</Text>
                          </View>
                        ))}
                      </View>
                    )}
                  </GlassCard>
                </TouchableOpacity>
              ))}
            </View>
          ))}
        </View>
      )}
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
  headerTexts: {
    marginLeft: 10,
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 11,
    color: THEME.colors.textSecondary,
    marginTop: 2,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: THEME.colors.textSecondary,
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  collegeChips: {
    gap: 8,
    marginBottom: 16,
  },
  collegeChip: {
    backgroundColor: THEME.colors.backgroundElevated,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: THEME.radius.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  collegeChipActive: {
    borderColor: THEME.colors.primary,
    backgroundColor: 'rgba(0, 210, 255, 0.12)',
  },
  collegeChipText: {
    fontSize: 12,
    fontWeight: '700',
    color: THEME.colors.textSecondary,
  },
  collegeChipTextActive: {
    color: '#FFFFFF',
  },
  deptChips: {
    gap: 8,
    marginBottom: 20,
  },
  deptChip: {
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: THEME.radius.sm,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
  },
  deptChipActive: {
    borderColor: THEME.colors.gold,
    backgroundColor: 'rgba(255, 215, 0, 0.1)',
  },
  deptChipText: {
    fontSize: 11,
    color: THEME.colors.textMuted,
    fontWeight: '600',
  },
  deptChipTextActive: {
    color: THEME.colors.gold,
    fontWeight: '700',
  },
  programSection: {
    marginTop: 6,
  },
  programBlock: {
    marginBottom: 20,
  },
  programHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.colors.backgroundSecondary,
    padding: 12,
    borderRadius: THEME.radius.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  programName: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  curriculumTag: {
    fontSize: 11,
    color: THEME.colors.textMuted,
    marginTop: 2,
  },
  eligibleBadge: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: THEME.radius.full,
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.3)',
  },
  eligibleText: {
    fontSize: 10,
    fontWeight: '800',
    color: THEME.colors.success,
  },
  courseCard: {
    marginBottom: 12,
  },
  courseRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  courseMain: {
    flex: 1,
    paddingRight: 10,
  },
  courseCodeBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(0, 210, 255, 0.15)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginBottom: 4,
  },
  courseCodeText: {
    fontSize: 10,
    fontWeight: '800',
    color: THEME.colors.primary,
  },
  courseTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  courseMeta: {
    fontSize: 11,
    color: THEME.colors.textSecondary,
    marginTop: 3,
  },
  weightBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255, 215, 0, 0.12)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: THEME.radius.full,
  },
  weightText: {
    fontSize: 11,
    fontWeight: '800',
    color: THEME.colors.gold,
  },
  chapterPreview: {
    marginTop: 10,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.06)',
  },
  chapterTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: THEME.colors.textSecondary,
    marginBottom: 4,
  },
  topicRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  topicName: {
    fontSize: 11,
    color: THEME.colors.textMuted,
  },
});
