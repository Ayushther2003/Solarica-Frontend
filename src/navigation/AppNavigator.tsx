import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';

// --- 1. Authentication and Initial Flow Screens ---
import Splash from './normal/Splash'; // Your splash screen with the first-launch logic
import OnboardingScreen from '../screens/OnBoardingScreen';
import LoginScreen from '../screens/authScreens/LoginScreen';
import SignupScreen from '../screens/authScreens/SignupScreen'; // We must register this to fix the error

// --- 2. Role-Based Dashboard Navigators (The main app containers) ---
// NOTE: Ensure these imports point to the correct files in your project.
import AdminDrawerNavigator from './drawer/AdminDrawerNavigator.tsx';

// --- 3. Utilities ---
import { RootStackParamList } from './types'; 
import { navigationRef } from '../utils/NavigationUtils';
import DriverDrawerNavigator from './drawer/DriverDrawerNavigator.tsx';
import SecurityDrawerNavigator from './drawer/SecurityDrawerNavigator.tsx';

const Stack = createStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
    return (
        <NavigationContainer ref={navigationRef}>
            <Stack.Navigator 
                initialRouteName="Splash" // Start here to run first-launch logic
                screenOptions={{ headerShown: false }}
            >
                
                {/* ==============================================
                   A. AUTHENTICATION & INITIAL FLOW STACK
                   ============================================== */}
                <Stack.Screen
                    name="Splash"
                    component={Splash} 
                    // Splash.js logic handles navigation to Onboarding or Login
                />
                
                <Stack.Screen
                    name="OnboardingScreen"
                    component={OnboardingScreen}
                    // Onboarding.js navigates to LoginScreen upon completion
                />
                
                <Stack.Screen
                    name="LoginScreen"
                    component={LoginScreen}
                    // LoginScreen.js handles navigation to SignupScreen or a Drawer
                />
                
                {/* FIX: This screen must be registered to resolve the "SignupScreen not handled" error */}
                <Stack.Screen
                    name="SignupScreen"
                    component={SignupScreen}
                />
                

                {/* ==============================================
                   B. ROLE-BASED DASHBOARD ENTRY POINTS
                   ============================================== */}
                
                {/* Admin Dashboard: Target of successful admin login */}
                <Stack.Screen
                    name="AdminDrawer"
                    component={AdminDrawerNavigator}
                    // Typically, you want to disable gestures/headers on these main containers
                />
                
                {/* Driver Dashboard: Target of successful driver login */}
                <Stack.Screen
                    name="DriverDrawer"
                    component={DriverDrawerNavigator}
                />

                {/* Security Dashboard: Target of successful security login */}
                <Stack.Screen
                    name="SecurityDrawer" // Use the exact name targeted in LoginScreen.js
                    component={SecurityDrawerNavigator}
                />

            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;