import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    SafeAreaView,
    ScrollView,
    Alert,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
// NOTE: Replace these placeholder imports with actual imports from 'react-native-vector-icons/Ionicons' etc.


// Assuming you are using Native Stack Navigator props
const SignupScreen = ({ navigation }) => {
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const handleSignup = () => {
        // Placeholder signup logic
        Alert.alert("Signup Success", "Account created successfully! Redirecting to login.");
        
        // Replaced Expo router.replace with React Navigation's replace
        navigation.replace("LoginScreen");
    };
    
    const handleNavigateBack = () => {
        // Uses navigation.goBack() or navigation.navigate('LoginScreen')
        navigation.goBack();
    };
    
    const handleNavigateToLogin = () => {
        // Replaced Expo Link with navigation.navigate
        navigation.navigate("LoginScreen");
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
                {/* Replaced TouchableOpacity with navigation logic */}
                <TouchableOpacity style={styles.backButton} onPress={handleNavigateBack}>
                    {/* Placeholder Icon */}
                    <Ionicons name="arrow-back" size={24} color="#6e665c" />
                </TouchableOpacity>

                <Text style={styles.title}>Create Account</Text>
                <Text style={styles.subtitle}>Fill in your details to create an account</Text>

                <Text style={styles.label}>Full Name</Text>
                <View style={styles.inputContainer}>
                    {/* Placeholder Icon */}
                    <MaterialCommunityIcons name="account-outline" size={20} color="#bb2525" style={{ marginRight: 8 }} />
                    <TextInput
                        style={styles.input}
                        value={fullName}
                        onChangeText={setFullName}
                        placeholder="Full Name"
                        placeholderTextColor="#999"
                    />
                </View>

                <Text style={styles.label}>Email Address</Text>
                <View style={styles.inputContainer}>
                    {/* Placeholder Icon */}
                    <MaterialCommunityIcons name="email-outline" size={20} color="#bb2525" style={{ marginRight: 8 }} />
                    <TextInput
                        style={styles.input}
                        value={email}
                        onChangeText={setEmail}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        placeholder="Email Address"
                        placeholderTextColor="#999"
                    />
                </View>

                <Text style={styles.label}>Password</Text>
                <View style={styles.inputContainer}>
                    {/* Placeholder Icon */}
                    <MaterialCommunityIcons name="lock-outline" size={20} color="#bb2525" style={{ marginRight: 8 }} />
                    <TextInput
                        style={styles.input}
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry={!showPassword}
                        placeholder="Password"
                        placeholderTextColor="#999"
                    />
                    <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                        <MaterialCommunityIcons
                            name={showPassword ? "eye-off-outline" : "eye-outline"}
                            size={20}
                            color="#bb2525"
                        />
                    </TouchableOpacity>
                </View>

                <TouchableOpacity style={styles.createButton} onPress={handleSignup}>
                    <Text style={styles.createButtonText}>Create Account</Text>
                </TouchableOpacity>

                <View style={styles.footer}>
                    <Text style={styles.footerText}>
                        Already have an account?
                    </Text>
                    {/* Replaced Expo Link with TouchableOpacity and navigation */}
                    <TouchableOpacity onPress={handleNavigateToLogin}>
                        <Text style={[styles.linkText, { marginLeft: 4 }]}>Sign In</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

// --- styles (copied from your original code) ---
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f9f4ea",
        paddingHorizontal: 24,
        paddingTop: 24,
    },
    backButton: {
        width: 40,
        height: 40,
        backgroundColor: "#f0e8da",
        borderRadius: 20,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 24,
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        color: "#3e3e3e",
        marginBottom: 4,
    },
    subtitle: {
        color: "#8c8c8c",
        fontSize: 14,
        marginBottom: 24,
    },
    label: {
        fontWeight: "600",
        marginBottom: 6,
        color: "#555",
    },
    inputContainer: {
        flexDirection: "row",
        backgroundColor: "#fff",
        paddingHorizontal: 12,
        paddingVertical: 12,
        borderRadius: 12,
        alignItems: "center",
        marginBottom: 20,
        elevation: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 1.5,
    },
    input: { flex: 1, fontSize: 16, color: "#555", marginLeft: 8 },
    createButton: {
        backgroundColor: "#bb2525",
        paddingVertical: 16,
        borderRadius: 12,
        marginBottom: 40,
        alignItems: "center",
        elevation: 3,
    },
    createButtonText: {
        color: "white",
        fontWeight: "600",
        fontSize: 18,
    },
    footer: { 
        alignItems: "center",
        flexDirection: 'row',
        justifyContent: 'center',
    },
    footerText: { color: "#888" },
    linkText: { color: "#bb2525", fontWeight: "700" },
});

export default SignupScreen;