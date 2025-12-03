import { View, StyleSheet, Image } from 'react-native';
import React, { useEffect } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

// NOTE: You must update these imports to match your project's structure
import { RootStackParamList } from '../types'; 
import LinearGradient from 'react-native-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { storage } from '../../utils/storage'; // Assuming this holds your MMKV/AsyncStorage

type SplashProps = NativeStackScreenProps<RootStackParamList, 'Splash'>;

const SPLASH_DURATION = 2000; // 2 seconds

const Splash: React.FC<SplashProps> = ({ navigation }) => {
  // --- Reanimated Animation Setup ---
  const scale = useSharedValue(0.5);
  const opacity = useSharedValue(0);

  useEffect(() => {
    // 1. Start the animation
    scale.value = withSpring(1, { damping: 10, stiffness: 100 });
    opacity.value = withTiming(1, { duration: 800, easing: Easing.out(Easing.ease) });

    // 2. Wait for animation/splash duration to complete
    const timer = setTimeout(async () => {
      const isAppFirstLaunched = storage.getString('isAppFirstLaunched');

      if (isAppFirstLaunched === undefined) {
        // --- FIRST LAUNCH ---
        storage.set('isAppFirstLaunched', 'false');
        navigation.replace('OnboardingScreen');
      } else {
        // --- SUBSEQUENT LAUNCH ---
        // You can add simple token checks here if absolutely needed,
        // but for a truly simple screen, just navigate to the main flow.
        const accessToken = storage.getString('accessToken');

        if (accessToken) {
          // If a token exists, assume the user is logged in
          navigation.replace('Parent'); 
        } else {
          // If no token, go to the login/onboarding screen
          navigation.replace('OnboardingScreen');
        }
      }
    }, SPLASH_DURATION);

    return () => clearTimeout(timer); // Cleanup timer on unmount
  }, [navigation, scale, opacity]); 

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
      opacity: opacity.value,
    };
  });

  return (
    <LinearGradient
      colors={['#5e6d71', '#f9f4d7', '#5e6d71']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <Animated.View style={animatedStyle}>
        <Image
          source={require('../../assets/icons/logoT.png')}
          style={styles.image}
        />
      </Animated.View>
    </LinearGradient>
  );
};

export default Splash;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: 150,
    height: 150,
    resizeMode: 'contain',
  },
});