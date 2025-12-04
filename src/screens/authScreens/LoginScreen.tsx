import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    SafeAreaView,
    Alert,
    Platform,
    KeyboardAvoidingView,
    Vibration,
    ScrollView, // Imported ScrollView for robust keyboard handling
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

// Reanimated imports for enhanced touch feedback
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    runOnJS,
} from 'react-native-reanimated';
import { TapGestureHandler, State } from 'react-native-gesture-handler';

// IMPORT UTILS (Ensure correct paths)
import { replace } from "../../utils/NavigationUtils"; 
import { USERS } from "../../utils/Constants"; 

// --- Constants for Validation ---
const MIN_PASSWORD_LENGTH = 6;
const MOBILE_NUMBER_LENGTH = 10;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


// --- Custom Reanimated Button Component for UX ---
interface AnimatedButtonProps {
    onPress: () => void;
    children: React.ReactNode;
    style?: any;
}

const AnimatedPressable: React.FC<AnimatedButtonProps> = ({ onPress, children, style }) => {
    const scale = useSharedValue(1);

    const onHandlerStateChange = (event: { nativeEvent: { state: any; }; }) => {
        'worklet';
        if (event.nativeEvent.state === State.BEGAN) {
            scale.value = withTiming(0.95, { duration: 150 });
            // Add subtle haptic feedback on press down
            runOnJS(Vibration.vibrate)([1]); 
        } else if (event.nativeEvent.state === State.END) {
            scale.value = withTiming(1, { duration: 250 });
            runOnJS(onPress)();
        } else if (event.nativeEvent.state === State.CANCELLED || event.nativeEvent.state === State.FAILED) {
            scale.value = withTiming(1, { duration: 150 });
        }
    };

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [{ scale: scale.value }],
        };
    });

    return (
        <TapGestureHandler onHandlerStateChange={onHandlerStateChange}>
            <Animated.View style={[style, animatedStyle]}>
                {children}
            </Animated.View>
        </TapGestureHandler>
    );
};
// --------------------------------------------------


const LoginScreen = () => {
    const [credential, setCredential] = useState("");
    const [password, setPassword] = useState("");
    
    // UI-Friendly Enhancement: State for Input Focus
    const [isCredentialFocused, setIsCredentialFocused] = useState(false);
    const [isPasswordFocused, setIsPasswordFocused] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    /**
     * Helper function to dynamically style the input container based on focus state.
     */
    const getInputStyle = (isFocused: boolean) => [
        styles.inputContainer,
        isFocused && styles.inputContainerFocused,
    ];

    const handleLogin = () => {
        // --- 1. Basic Required Field Validation ---
        if (!credential.trim() || !password) {
            Alert.alert("Input Required", "Please enter both Login ID and Password.");
            return;
        }

        // --- 2. Credential Format Validation ---
        const isEmail = credential.includes('@');
        const isMobile = !isNaN(Number(credential)) && credential.trim().length > 0;
        
        if (isEmail && !EMAIL_REGEX.test(credential)) {
            Alert.alert("Invalid ID", "Please enter a valid email address format.");
            return;
        }

        // Added more flexible mobile number check based on input format
        if (!isEmail && isMobile && credential.length !== MOBILE_NUMBER_LENGTH) {
            Alert.alert("Invalid ID", `Mobile number must be ${MOBILE_NUMBER_LENGTH} digits long.`);
            return;
        }

        // --- 3. Password Length Validation ---
        if (password.length < MIN_PASSWORD_LENGTH) {
            Alert.alert("Invalid Password", `Password must be at least ${MIN_PASSWORD_LENGTH} characters long.`);
            return;
        }

        // --- 4. Authentication and Role-Based Navigation ---
        const user = USERS.find(
            (u) => 
                (u.email === credential || u.mobile === credential) && 
                u.password === password
        );

        if (!user) {
            Alert.alert("Login Failed", "Invalid Login ID or Password. Access is restricted to authorized users.");
            return;
        }

        // --- Successful Login: Respective Dashboard Navigation ---
        let dashboardRoute;
        if (user.role === "admin") {
            dashboardRoute = "AdminDrawer"; 
        } else if (user.role === "driver") {
            dashboardRoute = "DriverDrawer";
        } else if (user.role === "security") {
            dashboardRoute = "SecurityDrawer";
        } else {
             Alert.alert("Error", "Unknown user role. Cannot navigate.");
             return;
        }

        replace(dashboardRoute);
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* KeyboardAvoidingView setup */}
            <KeyboardAvoidingView 
                style={styles.keyboardContainer}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                keyboardVerticalOffset={0} // Setting to 0 usually works best with ScrollView
            >
                {/* Use ScrollView for content to handle keyboard push/scroll */}
                <ScrollView 
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled" // Prevents keyboard dismissal when tapping outside input
                >
                    <View style={styles.content}>
                        <Text style={styles.title}>Login</Text>
                        <Text style={styles.subtitle}>Use your assigned credentials to access the system.</Text>

                        {/* --- Login ID Input (Email or Mobile) --- */}
                        <Text style={styles.label}>Email Address or Mobile Number</Text>
                        <View style={getInputStyle(isCredentialFocused)}>
                            <Ionicons name="person-outline" size={20} color={isCredentialFocused ? "#bb2525" : "#888"} />
                            <TextInput
                                style={styles.input}
                                value={credential}
                                onChangeText={setCredential}
                                placeholder="Email or Mobile Number"
                                autoCapitalize="none"
                                placeholderTextColor="#888"
                                onFocus={() => setIsCredentialFocused(true)}
                                onBlur={() => setIsCredentialFocused(false)}
                            />
                        </View>

                        {/* --- Password Input --- */}
                        <Text style={styles.label}>Password</Text>
                        <View style={getInputStyle(isPasswordFocused)}>
                            <Ionicons name="lock-closed-outline" size={20} color={isPasswordFocused ? "#bb2525" : "#888"} />
                            <TextInput
                                style={styles.input}
                                value={password}
                                onChangeText={setPassword}
                                secureTextEntry={!showPassword}
                                placeholder="********"
                                placeholderTextColor="#888"
                                onFocus={() => setIsPasswordFocused(true)}
                                onBlur={() => setIsPasswordFocused(false)}
                                onSubmitEditing={handleLogin}
                            />
                            <TouchableOpacity 
                                onPress={() => {
                                    setShowPassword(!showPassword);
                                    Vibration.vibrate([1]);
                                }}
                                style={styles.passwordToggle}
                            >
                                <Ionicons
                                    name={showPassword ? "eye-off-outline" : "eye-outline"}
                                    size={20}
                                    color="#bb2525"
                                />
                            </TouchableOpacity>
                        </View>

                        {/* --- Forgot Password Link --- */}
                        <TouchableOpacity style={styles.forgotPasswordButton}>
                            <Text style={styles.linkText}>Forgot Password?</Text>
                        </TouchableOpacity>

                        {/* --- Sign In Button (Advanced Press Feedback) --- */}
                        <AnimatedPressable 
                            style={styles.signInButton} 
                            onPress={handleLogin}
                        >
                            <Text style={styles.signInButtonText}>Sign In</Text>
                        </AnimatedPressable>
                    
                    </View>
                </ScrollView>

                {/* --- Footer (Outside the ScrollView to keep it anchored) --- */}
                <View style={[styles.footer, { justifyContent: 'center' }]}>
                    <Text style={styles.footerText}>
                        Authorized access only. Contact administration for assistance.
                    </Text>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

export default LoginScreen;

// --- Stylesheet ---
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f9f4ea",
    },
    keyboardContainer: {
        flex: 1,
    },
    scrollContent: {
        // Minimum height to allow flex: 1 inside if needed, but primarily for ScrollView to wrap content
        flexGrow: 1, 
    },
    content: {
        flex: 1, 
        paddingHorizontal: 24,
        paddingTop: 40,
        paddingBottom: 20, // Add padding to separate last input/button from the footer/bottom
    },
    title: {
        fontSize: 32,
        fontWeight: "700",
        color: "#3e3e3e",
        marginBottom: 8,
        textAlign: 'center',
    },
    subtitle: {
        color: "#8c8c8c",
        fontSize: 16,
        marginBottom: 40,
        textAlign: 'center',
    },
    label: {
        fontWeight: "600",
        marginBottom: 8,
        color: "#555",
        fontSize: 14,
    },
    inputContainer: {
        flexDirection: "row",
        backgroundColor: "#fff",
        paddingHorizontal: 16,
        paddingVertical: Platform.OS === 'ios' ? 16 : 12, 
        borderRadius: 12,
        alignItems: "center",
        marginBottom: 20,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        borderWidth: 1,
        borderColor: '#f0e8da',
    },
    inputContainerFocused: {
        borderColor: "#bb2525",
        shadowOpacity: 0.2,
        elevation: 4,
    },
    input: { 
        flex: 1, 
        fontSize: 16, 
        color: "#3e3e3e", 
        marginLeft: 10, 
        paddingVertical: 0, 
    },
    passwordToggle: {
        paddingLeft: 10,
        paddingRight: 5,
    },
    forgotPasswordButton: {
        alignSelf: 'flex-end',
        marginBottom: 30,
    },
    signInButton: {
        backgroundColor: "#bb2525",
        paddingVertical: 18,
        borderRadius: 12,
        alignItems: "center",
        elevation: 5,
        shadowColor: '#bb2525',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        overflow: 'hidden',
    },
    signInButtonText: {
        color: "#fff",
        fontWeight: "700",
        fontSize: 18,
        letterSpacing: 0.5,
    },
    footer: { 
        paddingVertical: 20,
        borderTopWidth: 1,
        borderTopColor: '#e0e0e0',
        alignItems: "center",
        flexDirection: 'row',
        paddingHorizontal: 24,
    },
    footerText: { 
        color: "#888",
        fontSize: 14,
        textAlign: 'center',
    },
    linkText: { 
        color: "#bb2525", 
        fontWeight: "700",
        fontSize: 14,
    },
});