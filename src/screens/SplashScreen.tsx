import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  useWindowDimensions,
  Animated,
  StatusBar,
  Easing,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface SplashScreenProps {
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();
  const isDesktop = windowWidth > 1024;
  const isTablet = windowWidth >= 768 && windowWidth <= 1024;
  const frameWidth = isDesktop ? 440 : isTablet ? 520 : windowWidth;
  const frameHeight = windowHeight;

  const fadeAnim = useRef(new Animated.Value(1)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;
  const spinAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // 1. Continuous smooth 360-degree rotation of circular loading ring
    const spinLoop = Animated.loop(
      Animated.timing(spinAnim, {
        toValue: 1,
        duration: 850,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );
    spinLoop.start();

    // 2. Gentle pulsing effect on the loading ring
    const pulseLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.15,
          duration: 600,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 0.95,
          duration: 600,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );
    pulseLoop.start();

    // 3. Yellow loading fill that fills the pipe completely from 0% to 100%
    // When it reaches the very end, it smoothly opens the main app UI!
    Animated.timing(progressAnim, {
      toValue: 1,
      duration: 3000,
      easing: Easing.bezier(0.3, 0.1, 0.2, 1),
      useNativeDriver: false,
    }).start(({ finished }) => {
      if (finished) {
        // Smooth fade-out transition into the main application UI
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 350,
          useNativeDriver: true,
        }).start(() => {
          onFinish();
        });
      }
    });

    return () => {
      spinLoop.stop();
      pulseLoop.stop();
    };
  }, []);

  const spinInterpolation = spinAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  // Fills the pipe completely from 0% to 100%
  const pipeFillWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <Animated.View style={[styles.root, { opacity: fadeAnim }]}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      {/* Responsive centered frame for mobile, tablet, and PC screens */}
      <View style={[styles.frameWrapper, { width: frameWidth, height: frameHeight }]}>
        {/* Universal responsive background image for all screen sizes (Android, iOS, Web) */}
        <Image
          source={require('../../assets/images/splash_art.jpg')}
          style={styles.backgroundImage}
          resizeMode={isDesktop || isTablet ? 'contain' : 'cover'}
        />

        {/* Dynamic Animated Yellow Fill HUD */}
        {/* Precisely overlays the artwork's loading pipe without duplicating labels or outer borders */}
        <View style={styles.hudContainer}>
          {/* Animated Golden Glow Spinner directly over the artwork's ring */}
          <Animated.View
            style={[
              styles.spinnerWrapper,
              {
                transform: [
                  { rotate: spinInterpolation },
                  { scale: pulseAnim },
                ],
              },
            ]}
          >
            <View style={styles.ringTrack}>
              <View style={styles.ringGlowHead} />
            </View>
          </Animated.View>

          {/* The Pipe Container perfectly aligned over the image pipe */}
          <View style={styles.pipeTrack}>
            {/* Solid Glowing Yellow Fill that expands until the pipe is 100% full */}
            <Animated.View style={[styles.pipeFill, { width: pipeFillWidth }]}>
              <LinearGradient
                colors={['#FFE259', '#FFD700', '#FFA751']}
                start={{ x: 0, y: 0.5 }}
                end={{ x: 1, y: 0.5 }}
                style={StyleSheet.absoluteFill}
              />
              {/* Bright leading tip of the yellow fluid */}
              <View style={styles.pipeLeadingTip} />
            </Animated.View>
          </View>
        </View>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: '#040816',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  frameWrapper: {
    position: 'relative',
    overflow: 'hidden',
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  hudContainer: {
    position: 'absolute',
    bottom: 44,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    zIndex: 10,
  },
  spinnerWrapper: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24, // leaves clean breathing room so "Loading your learning journey..." in the art shows clearly
  },
  ringTrack: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2.5,
    borderColor: 'transparent',
    borderTopColor: '#FFD700',
    borderRightColor: '#FFE259',
    position: 'relative',
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 7,
    elevation: 5,
  },
  ringGlowHead: {
    position: 'absolute',
    top: -2,
    right: 1,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FFFFFF',
    shadowColor: '#FFE259',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 6,
  },
  pipeTrack: {
    width: '100%',
    maxWidth: 240,
    height: 8,
    backgroundColor: 'rgba(2, 6, 23, 0.4)',
    borderRadius: 4,
    overflow: 'hidden',
    position: 'relative',
  },
  pipeFill: {
    height: '100%',
    borderRadius: 4,
    position: 'relative',
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.95,
    shadowRadius: 8,
    elevation: 6,
  },
  pipeLeadingTip: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    width: 6,
    backgroundColor: '#FFFFFF',
    borderRadius: 3,
    opacity: 0.95,
  },
});
