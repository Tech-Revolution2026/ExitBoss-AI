import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  useWindowDimensions,
  TouchableOpacity,
  Modal,
  TextInput,
  StatusBar,
  Animated,
  ScrollView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Mail,
  X,
  Lock,
  User,
  Eye,
  EyeOff,
} from 'lucide-react-native';

interface AuthWelcomeScreenProps {
  onAuthenticated: () => void;
  onAdminAuthenticated?: () => void;
  onSkip?: () => void;
}

export const AuthWelcomeScreen: React.FC<AuthWelcomeScreenProps> = ({
  onAuthenticated,
  onAdminAuthenticated,
  onSkip,
}) => {
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();

  // For responsive layout on desktop PC, tablet, and mobile:
  // Maintain the artwork's native aspect ratio (approx 9:16 or 9:19.5 mobile portrait).
  const isDesktop = windowWidth > 1024;
  const isTablet = windowWidth >= 768 && windowWidth <= 1024;

  // Compute container dimensions: on PC or large tablets, frame the mobile card gracefully in center
  const cardWidth = isDesktop ? 440 : isTablet ? 520 : windowWidth;
  const cardHeight = windowHeight;

  const [modalType, setModalType] = useState<'signin' | 'create' | 'social_confirm' | null>(null);
  const [activeSocialProvider, setActiveSocialProvider] = useState<string>('Google');

  // Form states
  const [email, setEmail] = useState('tekalign.senior@aau.edu.et');
  const [password, setPassword] = useState('pass1234');
  const [fullName, setFullName] = useState('Tekalign Haile');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Animations
  const pulseButton = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();

    const pulseLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseButton, {
          toValue: 1.025,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseButton, {
          toValue: 0.98,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );
    pulseLoop.start();
    return () => pulseLoop.stop();
  }, []);

  const handleExecuteAuth = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setModalType(null);
      // Check if signing in with admin credentials:
      if (email.trim().toLowerCase() === 'exitboss' && password.trim() === 'exitboss') {
        if (onAdminAuthenticated) {
          onAdminAuthenticated();
          return;
        }
      }
      onAuthenticated();
    }, 700);
  };

  const handleSocialClick = (provider: string) => {
    setActiveSocialProvider(provider);
    setModalType('social_confirm');
  };

  return (
    <View style={styles.outerContainer}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      {/* Responsive centered frame for mobile, tablet, and PC screens */}
      <View style={[styles.cardFrame, { width: cardWidth, height: cardHeight }]}>
        {/* Full-bleed authentic Wachemo University artwork background */}
        <Image
          source={require('../../assets/images/auth_welcome_art.jpg')}
          style={styles.backgroundImage}
          resizeMode={isDesktop || isTablet ? 'contain' : 'cover'}
        />

        {/* Invisible Touch Tap-Targets Mapped Directly onto the Artwork Buttons */}
        {/* NO duplicate visual elements, borders, icons, or duplicate texts! */}
        <View style={styles.interactiveLayer} pointerEvents="box-none">
          {/* 1. Primary "Sign In" Button Hotspot */}
          <TouchableOpacity
            activeOpacity={0.65}
            onPress={() => setModalType('signin')}
            style={[
              styles.touchSignIn,
              {
                top: cardHeight * 0.57,
                left: cardWidth * 0.09,
                right: cardWidth * 0.09,
                height: cardHeight * 0.055,
              },
            ]}
          />

          {/* 2. Social Authentication Row Hotspots: Google | GitHub | Apple */}
          <View
            style={[
              styles.touchSocialRow,
              {
                top: cardHeight * 0.638,
                left: cardWidth * 0.09,
                right: cardWidth * 0.09,
                height: cardHeight * 0.075,
              },
            ]}
            pointerEvents="box-none"
          >
            <TouchableOpacity
              style={styles.touchSocialCard}
              activeOpacity={0.65}
              onPress={() => handleSocialClick('Google')}
            />
            <TouchableOpacity
              style={styles.touchSocialCard}
              activeOpacity={0.65}
              onPress={() => handleSocialClick('GitHub')}
            />
            <TouchableOpacity
              style={styles.touchSocialCard}
              activeOpacity={0.65}
              onPress={() => handleSocialClick('Apple')}
            />
          </View>

          {/* 3. "Sign In with Email" Hotspot */}
          <TouchableOpacity
            style={[
              styles.touchEmailBtn,
              {
                top: cardHeight * 0.726,
                left: cardWidth * 0.09,
                right: cardWidth * 0.09,
                height: cardHeight * 0.054,
              },
            ]}
            activeOpacity={0.65}
            onPress={() => setModalType('signin')}
          />

          {/* 4. "Create an Account" Hotspot */}
          <TouchableOpacity
            style={[
              styles.touchCreateBtn,
              {
                top: cardHeight * 0.788,
                left: cardWidth * 0.09,
                right: cardWidth * 0.09,
                height: cardHeight * 0.054,
              },
            ]}
            activeOpacity={0.65}
            onPress={() => setModalType('create')}
          />

          {/* 5. Bottom "Built for Ethiopian Students" / Quick Entry Hotspot */}
          <TouchableOpacity
            style={[
              styles.touchSkipArea,
              {
                top: cardHeight * 0.85,
                height: cardHeight * 0.06,
              },
            ]}
            activeOpacity={0.7}
            onPress={onAuthenticated}
          />
        </View>
      </View>

      {/* AUTHENTICATION MODAL SHEET (Sign In / Register / Social OAuth) */}
      <Modal
        visible={modalType !== null}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalType(null)}
      >
        <View style={styles.modalBackdrop}>
          <View style={[styles.modalSheet, (isDesktop || isTablet) && { maxWidth: 500, alignSelf: 'center', width: '100%', borderBottomLeftRadius: 24, borderBottomRightRadius: 24, marginBottom: 20 }]}>
            {/* Modal Header */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {modalType === 'signin' && 'Sign In to ExitBoss AI'}
                {modalType === 'create' && 'Create Your Student Account'}
                {modalType === 'social_confirm' && `Connect with ${activeSocialProvider}`}
              </Text>
              <TouchableOpacity onPress={() => setModalType(null)} style={styles.modalCloseBtn}>
                <X size={20} color="#64748B" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
              {modalType === 'social_confirm' ? (
                <View style={styles.socialConfirmBody}>
                  <Text style={{ fontSize: 44, marginVertical: 10 }}>
                    {activeSocialProvider === 'Google' ? '🇬' : activeSocialProvider === 'GitHub' ? '🐙' : '🍎'}
                  </Text>
                  <Text style={styles.socialConfirmHeading}>
                    Continue with {activeSocialProvider}
                  </Text>
                  <Text style={styles.socialConfirmSub}>
                    Fast, secure single sign-on for Ethiopian university students. We will sync your curriculum exit blueprint automatically.
                  </Text>
                  <TouchableOpacity
                    style={styles.confirmAuthBtn}
                    onPress={handleExecuteAuth}
                    disabled={isSubmitting}
                  >
                    <LinearGradient
                      colors={['#00D2FF', '#0072FF']}
                      style={styles.confirmAuthGradient}
                    >
                      <Text style={styles.confirmAuthText}>
                        {isSubmitting ? 'Authenticating...' : `Authorize ${activeSocialProvider} Sign In`}
                      </Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              ) : (
                <>
                  {modalType === 'create' && (
                    <View style={styles.inputGroup}>
                      <Text style={styles.inputLabel}>Full Name</Text>
                      <View style={styles.inputContainer}>
                        <User size={18} color="#64748B" />
                        <TextInput
                          style={styles.textInput}
                          placeholder="e.g. Tekalign Haile"
                          placeholderTextColor="#94A3B8"
                          value={fullName}
                          onChangeText={setFullName}
                        />
                      </View>
                    </View>
                  )}

                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>University Email / Username</Text>
                    <View style={styles.inputContainer}>
                      <Mail size={18} color="#64748B" />
                      <TextInput
                        style={styles.textInput}
                        placeholder="e.g. student@aau.edu.et"
                        placeholderTextColor="#94A3B8"
                        value={email}
                        onChangeText={setEmail}
                        autoCapitalize="none"
                        keyboardType="email-address"
                      />
                    </View>
                  </View>

                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Password</Text>
                    <View style={styles.inputContainer}>
                      <Lock size={18} color="#64748B" />
                      <TextInput
                        style={styles.textInput}
                        placeholder="Enter your password"
                        placeholderTextColor="#94A3B8"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry={!showPassword}
                      />
                      <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                        {showPassword ? (
                          <EyeOff size={18} color="#64748B" />
                        ) : (
                          <Eye size={18} color="#64748B" />
                        )}
                      </TouchableOpacity>
                    </View>
                  </View>

                  <TouchableOpacity
                    activeOpacity={0.88}
                    style={styles.confirmAuthBtn}
                    onPress={handleExecuteAuth}
                    disabled={isSubmitting}
                  >
                    <LinearGradient
                      colors={['#FFE259', '#FFA751']}
                      style={styles.confirmAuthGradient}
                    >
                      <Text style={styles.confirmAuthTextGold}>
                        {isSubmitting
                          ? 'Signing In...'
                          : modalType === 'signin'
                          ? 'Sign In to Dashboard'
                          : 'Create Student Account'}
                      </Text>
                    </LinearGradient>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.switchAuthTypeBtn}
                    onPress={() => setModalType(modalType === 'signin' ? 'create' : 'signin')}
                  >
                    <Text style={styles.switchAuthTypeText}>
                      {modalType === 'signin'
                        ? "Don't have an account? Create one"
                        : 'Already have an account? Sign In'}
                    </Text>
                  </TouchableOpacity>

                  {/* Quick Admin Sign In Hint & One-Tap Fill */}
                  {modalType === 'signin' && (
                    <TouchableOpacity
                      style={{ marginTop: 14, padding: 8, alignItems: 'center' }}
                      onPress={() => {
                        setEmail('exitboss');
                        setPassword('exitboss');
                      }}
                    >
                      <Text style={{ fontSize: 11, color: '#64748B' }}>
                        🔑 Sign in as Administrator? Tap here to prefill
                      </Text>
                    </TouchableOpacity>
                  )}
                </>
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: '#040E2A',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    width: '100%',
  },
  cardFrame: {
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: '#040E2A',
  },
  container: {
    flex: 1,
    backgroundColor: '#040E2A',
    position: 'relative',
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    top: 0,
    left: 0,
  },
  // The interactive layer is now a full-screen absolute overlay
  // with invisible hotspots — NO duplicate visuals
  interactiveLayer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 10,
  },
  // Invisible tap target for the golden "Sign In" pill in the artwork
  touchSignIn: {
    position: 'absolute',
    backgroundColor: 'transparent',
  },
  // Social row: Google | GitHub | Apple
  touchSocialRow: {
    position: 'absolute',
    flexDirection: 'row',
    gap: 8,
  },
  touchSocialCard: {
    flex: 1,
    backgroundColor: 'transparent',
    height: '100%',
  },
  // "Sign In with Email" row
  touchEmailBtn: {
    position: 'absolute',
    backgroundColor: 'transparent',
  },
  // "Create an Account" row
  touchCreateBtn: {
    position: 'absolute',
    backgroundColor: 'transparent',
  },
  // "Built for Ethiopian Students" / guest entry
  touchSkipArea: {
    position: 'absolute',
    left: 0,
    right: 0,
    backgroundColor: 'transparent',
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
    maxHeight: '85%',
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
  modalCloseBtn: {
    padding: 4,
  },
  modalBody: {
    paddingHorizontal: 20,
    paddingTop: 14,
  },
  inputGroup: {
    marginBottom: 14,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#475569',
    marginBottom: 6,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  textInput: {
    flex: 1,
    fontSize: 13,
    color: '#0F172A',
    padding: 0,
  },
  confirmAuthBtn: {
    width: '100%',
    height: 48,
    borderRadius: 24,
    overflow: 'hidden',
    marginTop: 10,
    marginBottom: 12,
  },
  confirmAuthGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  confirmAuthTextGold: {
    fontSize: 14,
    fontWeight: '900',
    color: '#1E1B4B',
  },
  confirmAuthText: {
    fontSize: 14,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  switchAuthTypeBtn: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  switchAuthTypeText: {
    fontSize: 12,
    color: '#0284C7',
    fontWeight: '700',
  },
  socialConfirmBody: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  socialConfirmHeading: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 6,
  },
  socialConfirmSub: {
    fontSize: 12,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 16,
  },
});
