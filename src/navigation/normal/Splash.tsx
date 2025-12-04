import { View, StyleSheet, Dimensions } from "react-native";
import React, { useEffect } from "react";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types";

import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withSequence,
  Easing,
} from "react-native-reanimated";

import LinearGradient from "react-native-linear-gradient";
import PngLogo from "../../assets/icons/PNGLOGO.svg";

import { storage } from "../../utils/storage";

const { width, height } = Dimensions.get("window");

type SplashProps = NativeStackScreenProps<RootStackParamList, "Splash">;

const Splash: React.FC<SplashProps> = ({ navigation }) => {
  // ---------------------------
  // SHARED VALUES
  // ---------------------------
  const blockProgress = useSharedValue(0);
  const logoScale = useSharedValue(0.8);
  const logoOpacity = useSharedValue(0);

  const BLOCK_COLOR_1 = "#C62829";
  const BLOCK_COLOR_2 = "#601314";

  // ---------------------------
  // PREMIUM BLOCK ANIMATION
  // ---------------------------
  const animateBlocks = () => {
    // 1️⃣ FIRST OPEN — Fast dramatic reveal
    blockProgress.value = withTiming(1, {
      duration: 600,
      easing: Easing.out(Easing.exp),
    });

    // 2️⃣ ATTRACTIVE REVERSE — slow + bounce
    blockProgress.value = withDelay(
      600,
      withTiming(0, {
        duration: 900,
        easing: Easing.out(Easing.back(2.3)), // premium bounce
      })
    );

    // 3️⃣ FINAL OPEN — smooth & premium
    blockProgress.value = withDelay(
      1500,
      withTiming(1, {
        duration: 700,
        easing: Easing.inOut(Easing.ease),
      })
    );
  };

  // ---------------------------
  // LOGO ANIMATION
  // ---------------------------
  const animateLogo = () => {
    // Fade-in
    logoOpacity.value = withDelay(
      1500,
      withTiming(1, { duration: 500, easing: Easing.out(Easing.ease) })
    );

    // Scale overshoot
    logoScale.value = withDelay(
      1500,
      withSequence(
        withTiming(1.8, {
          duration: 900,
          easing: Easing.out(Easing.back(1.7)),
        }),
        withTiming(1.7, {
          duration: 700,
          easing: Easing.inOut(Easing.ease),
        })
      )
    );
  };

  // ---------------------------
  // NAVIGATION LOGIC
  // ---------------------------
  const startNavigation = async () => {
    await new Promise((res) => setTimeout(res, 2600));

    const isFirst = storage.getString("isAppFirstLaunched");
    const token = storage.getString("accessToken");

    if (!isFirst) {
      storage.set("isAppFirstLaunched", "false");
      return navigation.replace("OnboardingScreen");
    }

    if (token) return navigation.replace("Parent");

    navigation.replace("LoginScreen");
  };

  // ---------------------------
  // RUN EVERYTHING ON MOUNT
  // ---------------------------
  useEffect(() => {
    animateBlocks();
    animateLogo();
    startNavigation();
  }, []);

  // ---------------------------
  // ANIMATED STYLES
  // ---------------------------
  const block1Style = useAnimatedStyle(() => {
    const delayFactor = 1.0; // stagger intensity
    const offset = blockProgress.value * (width + height) * 0.5 * delayFactor;

    return {
      transform: [
        { rotate: "-35deg" },
        { translateX: -offset * 1.5 },
        { translateY: -offset * 0.5 },
      ],
    };
  });

  const block2Style = useAnimatedStyle(() => {
    const delayFactor = 0.85; // slightly desynced to look cinematic
    const offset = blockProgress.value * (width + height) * 0.5 * delayFactor;

    return {
      transform: [
        { rotate: "-35deg" },
        { translateX: offset * 1.5 },
        { translateY: offset * 0.5 },
      ],
    };
  });

  const logoStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }],
  }));

  return (
    <View style={styles.container}>
      {/* BACKGROUND GRADIENT */}
      <LinearGradient
        colors={["#C62829", "#C32728", "#601314"]}
        style={styles.gradient}
      >
        <Animated.View style={logoStyle}>
          <PngLogo width={150} height={150} />
        </Animated.View>
      </LinearGradient>

      {/* BLOCKS OVERLAY */}
      <View style={styles.blockContainer}>
        <Animated.View
          style={[styles.block, { backgroundColor: BLOCK_COLOR_1 }, block1Style]}
        />
        <Animated.View
          style={[styles.block, { backgroundColor: BLOCK_COLOR_2 }, block2Style]}
        />
      </View>
    </View>
  );
};

export default Splash;

const styles = StyleSheet.create({
  container: { flex: 1 },
  gradient: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
  },
  blockContainer: { ...StyleSheet.absoluteFillObject },
  block: {
    position: "absolute",
    width: width * 2,
    height: height * 2,
    left: -width / 2,
    top: -height / 2,
    shadowColor: "#000",
    shadowOffset: { width: 5, height: 5 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 10,
  },
});
