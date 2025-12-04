import { View, StyleSheet, Dimensions } from 'react-native';
import React, { useEffect } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types'; 

import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    Easing,
    withSequence,
    withDelay,
} from 'react-native-reanimated';

// NOTE: Assuming these are installed and configured:
// 1. react-native-linear-gradient
import LinearGradient from 'react-native-linear-gradient'; 
// 2. react-native-svg-transformer (Allows SVG import as a component)
import PngLogo from '../../assets/icons/PNGLOGO.svg'; 

import { storage } from '../../utils/storage'; 

type SplashProps = NativeStackScreenProps<RootStackParamList, 'Splash'>;

const { width, height } = Dimensions.get('window');

// Total time before navigation is triggered, allowing the animations to complete
const SPLASH_DURATION = 2500; 

const Splash: React.FC<SplashProps> = ({ navigation }) => {
    // --- Shared Values ---
    // 0 = blocks covering, 1 = blocks off-screen (Diagonal Block Reveal)
    const blockOffset = useSharedValue(0); 
    // Logo In-Out
    const logoScale = useSharedValue(0.8);
    const logoOpacity = useSharedValue(0);

    // Define the colors from your provided image
    // BLOCK_COLOR_1: Brighter/Mid-tone red, used for the main moving block
    const BLOCK_COLOR_1 = '#C62829'; 
    // BLOCK_COLOR_2: Darker/Shadow red, used for the secondary moving block
    const BLOCK_COLOR_2 = '#601314'; 

    useEffect(() => {
        // --- 1. Block Reveal Animation (0ms to 600ms) ---
        // Move the blocks off-screen quickly and smoothly
        blockOffset.value = withTiming(1, { 
            duration: 600, 
            easing: Easing.inOut(Easing.ease) 
        });

        // --- 2. Logo Animation (Starts at 300ms, runs for ~1700ms) ---
        
        // Fade in: Starts slightly before block reveal ends for synchronization
        logoOpacity.value = withDelay(
            300, 
            withTiming(1, { duration: 500, easing: Easing.out(Easing.ease) })
        );

        // Scale sequence: Advanced overshoot/settle effect for a premium feel
        logoScale.value = withDelay(
            300, 
            withSequence(
                // In: Scale up past final size (overshoot)
                withTiming(1.8, { 
                    duration: 900, 
                    easing: Easing.out(Easing.back(1.7)) 
                }),
                // Out: Settle down to final size
                withTiming(1.7, { 
                    duration: 800, 
                    easing: Easing.inOut(Easing.ease) 
                })
            )
        );

        // --- 3. Navigation Logic ---
        const checkFirstLaunchAndNavigate = async () => {
            await new Promise(resolve => setTimeout(resolve, SPLASH_DURATION)); 

            const isAppFirstLaunched = storage.getString('isAppFirstLaunched');
            const accessToken = storage.getString('accessToken');
            
            if (!isAppFirstLaunched) { 
                storage.set('isAppFirstLaunched', 'false'); 
                navigation.replace('OnboardingScreen');
                return;
            }
            if (accessToken) {
                navigation.replace('Parent'); 
                return;
            }
            navigation.replace('LoginScreen');
        };

        checkFirstLaunchAndNavigate();
    }, [navigation]); 

    // --- Animated Styles ---

    const logoAnimatedStyle = useAnimatedStyle(() => {
        return {
            transform: [{ scale: logoScale.value }],
            opacity: logoOpacity.value,
        };
    });

    // Style for the top-left block (moves up and left)
    const block1Style = useAnimatedStyle(() => {
        const translate = blockOffset.value * (width + height) * 0.5;
        return {
            transform: [
                { rotate: '-35deg' }, 
                { translateX: -translate * 1.5 }, 
                { translateY: -translate * 0.5 }
            ],
            zIndex: 10, 
        };
    });

    // Style for the bottom-right block (moves down and right)
    const block2Style = useAnimatedStyle(() => {
        const translate = blockOffset.value * (width + height) * 0.5;
        return {
            transform: [
                { rotate: '-35deg' },
                { translateX: translate * 1.5 }, 
                { translateY: translate * 0.5 }
            ],
            zIndex: 10,
        };
    });

    return (
        <View style={styles.container}>
            {/* --- 1. The Background Gradient/Container --- 
            The red gradient is revealed as the blocks move apart.
            */}
            <LinearGradient
                // Colors matching your image: Brighter Red -> Slightly Transparent Red -> Darker Red
                colors={['#C62829', '#C32728', '#601314']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.gradientContainer}
            >
                {/* --- 2. Logo (Visible after 300ms) --- */}
                <Animated.View style={logoAnimatedStyle}>
                    {/* The PngLogo component is the imported SVG file */}
                    <PngLogo
                        width={styles.image.width} 
                        height={styles.image.height} 
                    />
                </Animated.View>
            </LinearGradient>
            
            {/* --- 3. Covering Blocks (Animated) --- */}
            <View style={styles.blockBase}>
                
                {/* Block 1: Top-Left moving part (Brighter Red) */}
                <Animated.View style={[styles.blockHalf, { backgroundColor: BLOCK_COLOR_1 }, block1Style]} />
                
                {/* Block 2: Bottom-Right moving part (Darker Red) */}
                <Animated.View style={[styles.blockHalf, { backgroundColor: BLOCK_COLOR_2 }, block2Style]} />
            
            </View>
        </View>
    );
};

export default Splash;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    gradientContainer: {
        // Covers the entire screen
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
    },
    blockBase: {
        // Container for the two halves, covers the entire screen
        ...StyleSheet.absoluteFillObject,
    },
    blockHalf: {
        // Make the blocks large enough to cover the screen even when rotated
        position: 'absolute',
        width: width * 2,
        height: height * 2,
        // Center the pivot point of the rotation/translation
        left: -width / 2,
        top: -height / 2,
        // Adds a subtle shadow to enhance the split effect
        shadowColor: '#000',
        shadowOffset: { width: 5, height: 5 },
        shadowOpacity: 0.5,
        shadowRadius: 10,
        elevation: 10, // For Android shadow
    },
    image: {
        // Defines the size for the SVG logo component
        width: 150,
        height: 150,
        // resizeMode is ignored by SVG, but kept for consistency if it were a raster image
        resizeMode: 'contain', 
    },
});