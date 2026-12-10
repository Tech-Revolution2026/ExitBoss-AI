import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  View,
  SafeAreaView,
  TouchableOpacity,
  Text,
  StatusBar,
  Animated,
} from 'react-native';
import {
  LayoutDashboard,
  Brain,
  CheckSquare,
  FolderTree,
  FileCheck2,
  Layers,
  BookOpen,
  Info,
} from 'lucide-react-native';
import { THEME } from './src/theme';
import { ThemeLocalizationProvider, useAppTheme } from './src/theme/ThemeContext';
import { AppHeader } from './src/components/AppHeader';
import { SplashScreen } from './src/screens/SplashScreen';
import { AuthWelcomeScreen } from './src/screens/AuthWelcomeScreen';
import { OnboardingAcademicScreen } from './src/screens/OnboardingAcademicScreen';
import { OnboardingAITutorScreen } from './src/screens/OnboardingAITutorScreen';
import { DashboardScreen } from './src/screens/DashboardScreen';
import { LibraryScreen } from './src/screens/LibraryScreen';
import { QuizScreen } from './src/screens/QuizScreen';
import { AIStudyScreen } from './src/screens/AIStudyScreen';
import { AcademicCatalogScreen } from './src/screens/AcademicCatalogScreen';
import { FlashcardsScreen } from './src/screens/FlashcardsScreen';
import { PastExamBankScreen } from './src/screens/PastExamBankScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';
import { AboutScreen } from './src/screens/AboutScreen';
import { AdminDashboardScreen } from './src/screens/AdminDashboardScreen';

type AppFlowState = 'splash' | 'auth_welcome' | 'onboarding_step1' | 'onboarding_step2' | 'main';

type TabType =
  | 'dashboard'
  | 'library'
  | 'academic'
  | 'quiz'
  | 'aistudy'
  | 'flashcards'
  | 'pastpapers'
  | 'settings'
  | 'about';

function MainAppContent() {
  // Master Onboarding & Auth Journey:
  // 1. Splash Screen (Liquid Yellow Pipe Fill to 100%)
  // 2. Auth Welcome Screen (Wachemo University artwork • Sign In • Google/GitHub/Apple • Email • Create Account)
  // 3. Step 1 of 2: Personalize Academic Path (45+ Universities & Engineering Curricula)
  // 4. Step 2 of 2: AI Tutor Introduction
  // 5. Main Learning Platform
  const [appState, setAppState] = useState<AppFlowState>('splash');
  const [currentTab, setCurrentTab] = useState<TabType>('dashboard');
  const [activeQuizScore, setActiveQuizScore] = useState<number | null>(null);
  const [showAdminModal, setShowAdminModal] = useState<boolean>(false);

  // Dynamic Theme & Localization hook
  const { t, palette } = useAppTheme();

  // Selected academic profile
  const [academicProfile, setAcademicProfile] = useState({
    university: 'Wachemo University',
    college: 'College of Engineering and Technology',
    department: 'Department of Information Technology (IT)',
    program: 'Information Technology (B.Sc.)',
  });

  // 1. Initial Animated Splash Screen
  if (appState === 'splash') {
    return <SplashScreen onFinish={() => setAppState('auth_welcome')} />;
  }

  // 2. Authentic Welcome Back / Sign In Screen (Wachemo University artwork)
  if (appState === 'auth_welcome') {
    return (
      <>
        <AuthWelcomeScreen
          onAuthenticated={() => setAppState('onboarding_step1')}
          onAdminAuthenticated={() => {
            setAppState('main');
            setShowAdminModal(true);
          }}
          onSkip={() => setAppState('onboarding_step1')}
        />
        {showAdminModal && (
          <AdminDashboardScreen onClose={() => setShowAdminModal(false)} />
        )}
      </>
    );
  }

  // 3. Onboarding Step 1 of 2: Academic Personalization
  if (appState === 'onboarding_step1') {
    return (
      <OnboardingAcademicScreen
        onContinue={(selected) => {
          setAcademicProfile(selected);
          setAppState('onboarding_step2');
        }}
        onSkip={() => setAppState('main')}
      />
    );
  }

  // 4. Onboarding Step 2 of 2: AI Tutor Introduction
  if (appState === 'onboarding_step2') {
    return (
      <OnboardingAITutorScreen
        onContinue={() => setAppState('main')}
      />
    );
  }

  // 5. Main Learning Platform
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />

      {/* Top Header with Notification & Top Settings Button */}
      <AppHeader
        studentName="Tekalign (Senior)"
        universityCode={academicProfile.university.split(' ')[0] + ' ' + (academicProfile.department.includes('Information Technology') ? 'IT' : 'SE')}
        streakDays={14}
        onSettingsPress={() => setCurrentTab('settings')}
        onNotificationsPress={() => setCurrentTab('settings')}
        onProfilePress={() => setCurrentTab('about')}
      />

      {/* Admin Dashboard Modal */}
      {showAdminModal && (
        <AdminDashboardScreen onClose={() => setShowAdminModal(false)} />
      )}

      {/* Main Screen Body with Responsive Container for Mobile, Tablet & PC Desktop */}
      <View style={styles.screenContainer}>
        <View style={styles.responsiveWrapper}>
          <View style={styles.responsiveContent}>
            {currentTab === 'dashboard' && (
              <DashboardScreen
                onStartQuiz={() => setCurrentTab('quiz')}
                onOpenAIStudy={() => setCurrentTab('aistudy')}
                onOpenDocument={(id) => setCurrentTab('library')}
                onOpenExam={(id) => setCurrentTab('pastpapers')}
              />
            )}

            {currentTab === 'library' && (
              <LibraryScreen
                initialDepartmentCode="IT"
                onAskAIAboutDoc={(docTitle) => setCurrentTab('aistudy')}
                onPracticeQuizFromDoc={(docTitle) => setCurrentTab('quiz')}
              />
            )}

            {currentTab === 'academic' && (
              <AcademicCatalogScreen
                onSelectCourse={(code) => setCurrentTab('quiz')}
              />
            )}

            {currentTab === 'quiz' && (
              <QuizScreen
                onBack={() => setCurrentTab('dashboard')}
                onComplete={(score) => setActiveQuizScore(score)}
              />
            )}

            {currentTab === 'aistudy' && <AIStudyScreen />}

            {currentTab === 'flashcards' && <FlashcardsScreen />}

            {currentTab === 'pastpapers' && (
              <PastExamBankScreen
                onStartExam={(paperId) => setCurrentTab('quiz')}
              />
            )}

            {currentTab === 'settings' && <SettingsScreen />}

            {currentTab === 'about' && <AboutScreen />}
          </View>
        </View>
      </View>

      {/* Bottom Floating Navigation Bar: Home, Library, Practice, Cards, AI Tutor, and About */}
      <View style={styles.bottomNavContainer}>
        <View style={styles.bottomNavWrapper}>
          <View style={styles.bottomNav}>
          {/* 1. Home */}
          <TouchableOpacity
            style={[styles.navItem, currentTab === 'dashboard' && styles.navItemActive]}
            onPress={() => setCurrentTab('dashboard')}
          >
            <LayoutDashboard
              size={18}
              color={currentTab === 'dashboard' ? palette.primary : THEME.colors.textMuted}
            />
            <Text
              style={[
                styles.navLabel,
                currentTab === 'dashboard' && { color: palette.primary, fontWeight: '700' },
              ]}
            >
              {t.home}
            </Text>
          </TouchableOpacity>

          {/* 2. Library */}
          <TouchableOpacity
            style={[styles.navItem, currentTab === 'library' && styles.navItemActive]}
            onPress={() => setCurrentTab('library')}
          >
            <BookOpen
              size={18}
              color={currentTab === 'library' ? palette.primary : THEME.colors.textMuted}
            />
            <Text
              style={[
                styles.navLabel,
                currentTab === 'library' && { color: palette.primary, fontWeight: '700' },
              ]}
            >
              {t.library}
            </Text>
          </TouchableOpacity>

          {/* 3. Practice */}
          <TouchableOpacity
            style={[styles.navItem, currentTab === 'quiz' && styles.navItemActive]}
            onPress={() => setCurrentTab('quiz')}
          >
            <CheckSquare
              size={18}
              color={currentTab === 'quiz' ? palette.primary : THEME.colors.textMuted}
            />
            <Text
              style={[
                styles.navLabel,
                currentTab === 'quiz' && { color: palette.primary, fontWeight: '700' },
              ]}
            >
              {t.practice}
            </Text>
          </TouchableOpacity>

          {/* 4. Cards */}
          <TouchableOpacity
            style={[styles.navItem, currentTab === 'flashcards' && styles.navItemActive]}
            onPress={() => setCurrentTab('flashcards')}
          >
            <Layers
              size={18}
              color={currentTab === 'flashcards' ? palette.primary : THEME.colors.textMuted}
            />
            <Text
              style={[
                styles.navLabel,
                currentTab === 'flashcards' && { color: palette.primary, fontWeight: '700' },
              ]}
            >
              {t.cards}
            </Text>
          </TouchableOpacity>

          {/* 5. AI Tutor */}
          <TouchableOpacity
            style={[styles.navItem, currentTab === 'aistudy' && styles.navItemActive]}
            onPress={() => setCurrentTab('aistudy')}
          >
            <Brain
              size={18}
              color={currentTab === 'aistudy' ? palette.primary : THEME.colors.textMuted}
            />
            <Text
              style={[
                styles.navLabel,
                currentTab === 'aistudy' && { color: palette.primary, fontWeight: '700' },
              ]}
            >
              {t.aiTutor}
            </Text>
          </TouchableOpacity>

          {/* 6. About Developer & App */}
          <TouchableOpacity
            style={[styles.navItem, currentTab === 'about' && styles.navItemActive]}
            onPress={() => setCurrentTab('about')}
          >
            <Info
              size={18}
              color={currentTab === 'about' ? palette.primary : THEME.colors.textMuted}
            />
            <Text
              style={[
                styles.navLabel,
                currentTab === 'about' && { color: palette.primary, fontWeight: '700' },
              ]}
            >
              About
            </Text>
          </TouchableOpacity>
        </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <ThemeLocalizationProvider>
      <MainAppContent />
    </ThemeLocalizationProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: THEME.colors.background,
  },
  screenContainer: {
    flex: 1,
  },
  responsiveWrapper: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
  },
  responsiveContent: {
    flex: 1,
    width: '100%',
    maxWidth: 1200,
  },
  bottomNavContainer: {
    backgroundColor: THEME.colors.backgroundSecondary,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.08)',
    paddingBottom: 4,
    paddingTop: 4,
    alignItems: 'center',
    width: '100%',
  },
  bottomNavWrapper: {
    width: '100%',
    maxWidth: 1200,
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 5,
    paddingHorizontal: 6,
    borderRadius: THEME.radius.sm,
  },
  navItemActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
  },
  navLabel: {
    fontSize: 10,
    color: THEME.colors.textMuted,
    marginTop: 3,
    fontWeight: '500',
  },
});
