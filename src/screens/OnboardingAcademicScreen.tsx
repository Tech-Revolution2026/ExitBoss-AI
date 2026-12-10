import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  Dimensions,
  Animated,
  StatusBar,
  Platform,
  TextInput,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Building2,
  Users,
  GraduationCap,
  FileBadge,
  ChevronDown,
  Info,
  Check,
  X,
  ArrowRight,
  Search,
} from 'lucide-react-native';
import { THEME } from '../theme';
import { ALL_ETHIOPIAN_UNIVERSITIES } from '../data/ethiopianUniversities';
import { COMPREHENSIVE_ETHIOPIAN_CATALOG } from '../data/comprehensiveAcademicCatalog';

const { width, height } = Dimensions.get('window');

interface OnboardingScreenProps {
  onContinue: (selected: {
    university: string;
    college: string;
    department: string;
    program: string;
  }) => void;
  onSkip: () => void;
}

type ModalType = 'university' | 'college' | 'department' | 'program' | null;

export const OnboardingAcademicScreen: React.FC<OnboardingScreenProps> = ({
  onContinue,
  onSkip,
}) => {
  // Selected state - Wachemo University default
  const [selectedUni, setSelectedUni] = useState<{ id: string; name: string } | null>({
    id: 'wachemo',
    name: 'Wachemo University',
  });
  const [selectedCol, setSelectedCol] = useState<{ id: string; name: string } | null>({
    id: 'col-eng',
    name: 'College of Engineering and Technology',
  });
  const [selectedDept, setSelectedDept] = useState<{ id: string; name: string } | null>({
    id: 'dept-it',
    name: 'Department of Information Technology (IT)',
  });
  const [selectedProg, setSelectedProg] = useState<{ id: string; name: string } | null>({
    id: 'prog-it-bsc',
    name: 'Information Technology (B.Sc.)',
  });

  // Modal selector state & search filter query
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Available options derived from academic catalog
  const currentCol = COMPREHENSIVE_ETHIOPIAN_CATALOG.find((c) => c.id === selectedCol?.id);
  const currentDept = currentCol?.departments.find((d) => d.id === selectedDept?.id);

  // Filtered universities in alphabetical order
  const filteredUniversities = useMemo(() => {
    if (!searchQuery.trim()) return ALL_ETHIOPIAN_UNIVERSITIES;
    const q = searchQuery.toLowerCase();
    return ALL_ETHIOPIAN_UNIVERSITIES.filter(
      (u) => u.name.toLowerCase().includes(q) || u.code.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const handleSelectUniversity = (uni: { id: string; name: string }) => {
    setSelectedUni(uni);
    setActiveModal(null);
    setSearchQuery('');
  };

  const handleSelectCollege = (col: { id: string; name: string }) => {
    setSelectedCol(col);
    const catalogCol = COMPREHENSIVE_ETHIOPIAN_CATALOG.find((c) => c.id === col.id);
    if (catalogCol && catalogCol.departments.length > 0) {
      const firstDept = catalogCol.departments[0];
      setSelectedDept({ id: firstDept.id, name: firstDept.name });
      if (firstDept.programs.length > 0) {
        setSelectedProg({ id: firstDept.programs[0].id, name: firstDept.programs[0].name });
      } else {
        setSelectedProg(null);
      }
    } else {
      setSelectedDept(null);
      setSelectedProg(null);
    }
    setActiveModal(null);
    setSearchQuery('');
  };

  const handleSelectDepartment = (dept: { id: string; name: string }) => {
    setSelectedDept(dept);
    const catalogDept = currentCol?.departments.find((d) => d.id === dept.id);
    if (catalogDept && catalogDept.programs.length > 0) {
      setSelectedProg({ id: catalogDept.programs[0].id, name: catalogDept.programs[0].name });
    } else {
      setSelectedProg(null);
    }
    setActiveModal(null);
    setSearchQuery('');
  };

  const handleSelectProgram = (prog: { id: string; name: string }) => {
    setSelectedProg(prog);
    setActiveModal(null);
    setSearchQuery('');
  };

  const handleContinuePress = () => {
    onContinue({
      university: selectedUni?.name || 'Addis Ababa University',
      college: selectedCol?.name || 'College of Engineering and Technology',
      department: selectedDept?.name || 'Department of Information Technology (IT)',
      program: selectedProg?.name || 'Information Technology (B.Sc.)',
    });
  };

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

        {/* Step Indicator */}
        <View style={styles.stepSection}>
          <Text style={styles.stepText}>STEP 1 OF 2</Text>
          <View style={styles.stepTrack}>
            <View style={styles.stepFill} />
          </View>
        </View>

        {/* Title & Description */}
        <View style={styles.titleSection}>
          <Text style={styles.headline}>Let's personalize</Text>
          <Text style={styles.headlineHighlight}>your learning</Text>
          <Text style={styles.subtitle}>
            Choose your academic path across Ethiopia's 45+ universities to get verified exit exam materials.
          </Text>
        </View>

        {/* Main Selection Card (White Card with Dropdowns) */}
        <View style={styles.whiteCard}>
          {/* 1. University Selection */}
          <TouchableOpacity
            style={styles.dropdownRow}
            activeOpacity={0.8}
            onPress={() => {
              setSearchQuery('');
              setActiveModal('university');
            }}
          >
            <View style={[styles.iconBox, { backgroundColor: '#E0F2FE' }]}>
              <Building2 size={22} color="#0284C7" />
            </View>
            <View style={styles.dropdownInfo}>
              <Text style={styles.dropdownLabel}>University ({ALL_ETHIOPIAN_UNIVERSITIES.length} Universities A-Z)</Text>
              <Text
                style={[
                  styles.dropdownValue,
                  !selectedUni && styles.placeholderValue,
                ]}
                numberOfLines={1}
              >
                {selectedUni ? selectedUni.name : 'Select your university'}
              </Text>
            </View>
            <ChevronDown size={20} color="#64748B" />
          </TouchableOpacity>

          <View style={styles.divider} />

          {/* 2. College / Faculty Selection */}
          <TouchableOpacity
            style={styles.dropdownRow}
            activeOpacity={0.8}
            onPress={() => {
              setSearchQuery('');
              setActiveModal('college');
            }}
          >
            <View style={[styles.iconBox, { backgroundColor: '#D1FAE5' }]}>
              <Users size={22} color="#059669" />
            </View>
            <View style={styles.dropdownInfo}>
              <Text style={styles.dropdownLabel}>College / Faculty</Text>
              <Text
                style={[
                  styles.dropdownValue,
                  !selectedCol && styles.placeholderValue,
                ]}
                numberOfLines={1}
              >
                {selectedCol ? selectedCol.name : 'Select college or faculty'}
              </Text>
            </View>
            <ChevronDown size={20} color="#64748B" />
          </TouchableOpacity>

          <View style={styles.divider} />

          {/* 3. Department Selection */}
          <TouchableOpacity
            style={styles.dropdownRow}
            activeOpacity={0.8}
            onPress={() => {
              setSearchQuery('');
              setActiveModal('department');
            }}
          >
            <View style={[styles.iconBox, { backgroundColor: '#EDE9FE' }]}>
              <GraduationCap size={22} color="#7C3AED" />
            </View>
            <View style={styles.dropdownInfo}>
              <Text style={styles.dropdownLabel}>Department</Text>
              <Text
                style={[
                  styles.dropdownValue,
                  !selectedDept && styles.placeholderValue,
                ]}
                numberOfLines={1}
              >
                {selectedDept ? selectedDept.name : 'Select your department'}
              </Text>
            </View>
            <ChevronDown size={20} color="#64748B" />
          </TouchableOpacity>

          <View style={styles.divider} />

          {/* 4. Academic Program Selection */}
          <TouchableOpacity
            style={styles.dropdownRow}
            activeOpacity={0.8}
            onPress={() => {
              setSearchQuery('');
              setActiveModal('program');
            }}
          >
            <View style={[styles.iconBox, { backgroundColor: '#FEF3C7' }]}>
              <FileBadge size={22} color="#D97706" />
            </View>
            <View style={styles.dropdownInfo}>
              <Text style={styles.dropdownLabel}>Academic Program</Text>
              <Text
                style={[
                  styles.dropdownValue,
                  !selectedProg && styles.placeholderValue,
                ]}
                numberOfLines={1}
              >
                {selectedProg ? selectedProg.name : 'Select your program'}
              </Text>
            </View>
            <ChevronDown size={20} color="#64748B" />
          </TouchableOpacity>

          {/* Info pill */}
          <View style={styles.infoRow}>
            <Info size={14} color="#0284C7" />
            <Text style={styles.infoText}>
              You can update these <Text style={styles.infoHighlight}>choices anytime</Text> in your profile.
            </Text>
          </View>
        </View>

        {/* Continue Action Button (Glowing Golden Pill) */}
        <TouchableOpacity
          activeOpacity={0.88}
          onPress={handleContinuePress}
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

        {/* Skip Option */}
        <TouchableOpacity style={styles.skipButton} onPress={onSkip}>
          <Text style={styles.skipText}>I'll do this later</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* SELECTION MODALS */}
      <Modal
        visible={activeModal !== null}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setActiveModal(null)}
      >
        <View style={styles.modalBackdrop}>
          <View style={[styles.modalSheet, { maxWidth: 640, alignSelf: 'center', width: '100%' }]}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {activeModal === 'university' && `Select University (${filteredUniversities.length})`}
                {activeModal === 'college' && 'Select College / Faculty'}
                {activeModal === 'department' && 'Select Department'}
                {activeModal === 'program' && 'Select Academic Program'}
              </Text>
              <TouchableOpacity onPress={() => setActiveModal(null)} style={styles.closeBtn}>
                <X size={20} color="#64748B" />
              </TouchableOpacity>
            </View>

            {/* Live Search Field (especially useful for 45 universities) */}
            <View style={styles.searchBox}>
              <Search size={16} color="#64748B" />
              <TextInput
                style={styles.searchInput}
                placeholder="Search by name or code (e.g. AAU, BDU, ASTU, IT...)"
                placeholderTextColor="#94A3B8"
                value={searchQuery}
                onChangeText={setSearchQuery}
                autoCorrect={false}
              />
              {searchQuery.length > 0 && (
                <TouchableOpacity onPress={() => setSearchQuery('')}>
                  <X size={16} color="#94A3B8" />
                </TouchableOpacity>
              )}
            </View>

            <ScrollView style={styles.modalList} showsVerticalScrollIndicator={false}>
              {/* University Options (Alphabetical A-Z) */}
              {activeModal === 'university' &&
                filteredUniversities.map((u) => {
                  const isSelected = selectedUni?.id === u.id;
                  return (
                    <TouchableOpacity
                      key={u.id}
                      style={[styles.modalItem, isSelected && styles.modalItemSelected]}
                      onPress={() => handleSelectUniversity({ id: u.id, name: u.name })}
                    >
                      <View style={{ flex: 1 }}>
                        <Text style={[styles.modalItemText, isSelected && styles.modalItemTextSelected]}>
                          {u.name}
                        </Text>
                        <Text style={styles.modalItemSub}>{u.code} • Campuses: {u.campuses.join(', ')}</Text>
                      </View>
                      {isSelected && <Check size={18} color="#0284C7" />}
                    </TouchableOpacity>
                  );
                })}

              {/* College Options */}
              {activeModal === 'college' &&
                COMPREHENSIVE_ETHIOPIAN_CATALOG.filter(
                  (c) =>
                    !searchQuery ||
                    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    c.code.toLowerCase().includes(searchQuery.toLowerCase())
                ).map((c) => {
                  const isSelected = selectedCol?.id === c.id;
                  return (
                    <TouchableOpacity
                      key={c.id}
                      style={[styles.modalItem, isSelected && styles.modalItemSelected]}
                      onPress={() => handleSelectCollege({ id: c.id, name: c.name })}
                    >
                      <View style={{ flex: 1 }}>
                        <Text style={[styles.modalItemText, isSelected && styles.modalItemTextSelected]}>
                          {c.name}
                        </Text>
                        <Text style={styles.modalItemSub}>{c.code} • {c.departments.length} Departments</Text>
                      </View>
                      {isSelected && <Check size={18} color="#0284C7" />}
                    </TouchableOpacity>
                  );
                })}

              {/* Department Options */}
              {activeModal === 'department' &&
                currentCol?.departments
                  .filter(
                    (d) =>
                      !searchQuery ||
                      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      d.code.toLowerCase().includes(searchQuery.toLowerCase())
                  )
                  .map((d) => {
                    const isSelected = selectedDept?.id === d.id;
                    return (
                      <TouchableOpacity
                        key={d.id}
                        style={[styles.modalItem, isSelected && styles.modalItemSelected]}
                        onPress={() => handleSelectDepartment({ id: d.id, name: d.name })}
                      >
                        <View style={{ flex: 1 }}>
                          <Text style={[styles.modalItemText, isSelected && styles.modalItemTextSelected]}>
                            {d.name}
                          </Text>
                          <Text style={styles.modalItemSub}>{d.code}</Text>
                        </View>
                        {isSelected && <Check size={18} color="#0284C7" />}
                      </TouchableOpacity>
                    );
                  })}

              {/* Program Options */}
              {activeModal === 'program' &&
                currentDept?.programs
                  .filter(
                    (p) =>
                      !searchQuery ||
                      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      p.code.toLowerCase().includes(searchQuery.toLowerCase())
                  )
                  .map((p) => {
                    const isSelected = selectedProg?.id === p.id;
                    return (
                      <TouchableOpacity
                        key={p.id}
                        style={[styles.modalItem, isSelected && styles.modalItemSelected]}
                        onPress={() => handleSelectProgram({ id: p.id, name: p.name })}
                      >
                        <View style={{ flex: 1 }}>
                          <Text style={[styles.modalItemText, isSelected && styles.modalItemTextSelected]}>
                            {p.name}
                          </Text>
                          <Text style={styles.modalItemSub}>{p.curriculumVersion} ({p.durationYears} Years)</Text>
                        </View>
                        {isSelected && <Check size={18} color="#0284C7" />}
                      </TouchableOpacity>
                    );
                  })}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#04153B',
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
    paddingBottom: 40,
    alignItems: 'center',
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
  },
  brandHeader: {
    alignItems: 'center',
    marginBottom: 16,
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
    marginVertical: 14,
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
    width: 140,
    height: 5,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  stepFill: {
    width: '50%', // Step 1 of 2
    height: '100%',
    backgroundColor: '#FED100',
    borderRadius: 3,
  },
  titleSection: {
    alignItems: 'center',
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  headline: {
    fontSize: 26,
    fontWeight: '900',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  headlineHighlight: {
    fontSize: 26,
    fontWeight: '900',
    color: '#FED100',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 12.5,
    color: 'rgba(255, 255, 255, 0.78)',
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 18,
  },
  whiteCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    paddingVertical: 8,
    paddingHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
    marginBottom: 20,
  },
  dropdownRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  dropdownInfo: {
    flex: 1,
    paddingRight: 8,
  },
  dropdownLabel: {
    fontSize: 13,
    fontWeight: '800',
    color: '#0F172A',
  },
  dropdownValue: {
    fontSize: 12,
    color: '#475569',
    marginTop: 2,
    fontWeight: '500',
  },
  placeholderValue: {
    color: '#94A3B8',
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginHorizontal: 4,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 4,
    gap: 6,
  },
  infoText: {
    fontSize: 11,
    color: '#64748B',
    flex: 1,
    lineHeight: 15,
  },
  infoHighlight: {
    color: '#0284C7',
    fontWeight: '700',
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
    marginBottom: 14,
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
  skipButton: {
    paddingVertical: 6,
    marginBottom: 16,
  },
  skipText: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.8)',
    textDecorationLine: 'underline',
    fontWeight: '600',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 16,
    paddingBottom: 32,
    maxHeight: height * 0.75,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
  },
  closeBtn: {
    padding: 4,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    borderRadius: 12,
    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: '#0F172A',
    padding: 0,
  },
  modalList: {
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  modalItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F8FAFC',
  },
  modalItemSelected: {
    backgroundColor: '#F0F9FF',
    borderRadius: 10,
    paddingHorizontal: 8,
  },
  modalItemText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
  },
  modalItemTextSelected: {
    color: '#0284C7',
    fontWeight: '800',
  },
  modalItemSub: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
  },
});
