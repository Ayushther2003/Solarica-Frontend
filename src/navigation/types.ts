import { NavigationProp, RouteProp } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack'; 
import { DrawerScreenProps } from '@react-navigation/drawer';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';

// ===============================================
// 1. ROOT PARAM LIST (AppNavigator.tsx and AdminStack children)
// ===============================================

/**
 * Defines all screens accessible from the top-level Stack Navigator (AppNavigator.tsx)
 * and the screens navigated to directly from the AdminDashboard custom sidebar.
 */
export type RootStackParamList = {
  // --- A. AUTHENTICATION & INITIAL FLOW ---
  Splash: undefined;
  OnboardingScreen: undefined;
  LoginScreen: undefined;
  SignupScreen: undefined;
  
  // --- B. ROLE-BASED DASHBOARD ENTRY POINTS (Navigators) ---
  AdminDrawer: undefined; // Navigates to the Admin Drawer container
  DriverDrawer: undefined;
  SecurityDrawer: undefined;
  
  // --- C. ADMIN STACK SCREENS (Screens navigated to as children of AdminStack) ---
  // These are the screens accessed via the custom sidebar in AdminDashboard.
  AdminDashboard: undefined; 
  DriverMasterScreen: undefined; 
  SecurityMasterScreen: undefined; 
  VehicleMasterScreen: undefined; 
  ActivityScreen: undefined; 
  RequestsScreen: undefined; 
  ReportsScreen: undefined; 
  NotificationsScreen: undefined;

  // Example of a screen requiring a parameter:
  // DriverDetailsScreen: { driverId: string };
};

// ===============================================
// 2. DEDICATED ADMIN BOTTOM TAB LIST
// ===============================================

/**
 * Defines the screens available ONLY within the Admin Bottom Tab Navigator (adminBN.tsx).
 */
export type AdminBottomParamList = {
  AdminHomeTab: undefined;
  AdminAnalyticsTab: undefined;
  // Add other tab screens here (e.g., AdminAlertsTab)
};

// ===============================================
// 3. DEDICATED ADMIN DRAWER LIST
// ===============================================

/**
 * Defines the main sections accessible via the Admin side drawer (AdminDrawerNavigator.tsx).
 */
export type AdminDrawerParamList = {
  // This screen will render the Bottom Tab Navigator (AdminBottomNavigator)
  AdminDashboardRoot: undefined; 
  
  // This screen will render the Stack Navigator for driver management
  AdminDriverManagement: undefined; 
  
  // Add other dedicated top-level drawer items here
  AdminProfile: undefined;
  AdminLogout: undefined;
};


// ===============================================
// 4. HELPER TYPES (FOR COMPONENT PROPS)
// ===============================================

/**
 * Helper type for the props of any individual screen in the RootStack.
 * Use this for screens like: const LoginScreen: React.FC<RootStackScreenProps<'LoginScreen'>> = ({ navigation, route }) => { ... }
 */
export type RootStackScreenProps<Screen extends keyof RootStackParamList> = 
  NativeStackScreenProps<RootStackParamList, Screen>;


/**
 * Helper type for the props of any individual screen in the Admin Bottom Tab Navigator.
 */
export type AdminBottomScreenProps<Screen extends keyof AdminBottomParamList> = 
  BottomTabScreenProps<AdminBottomParamList, Screen>;


/**
 * Helper type for the props of any individual screen in the Admin Drawer Navigator.
 */
export type AdminDrawerScreenProps<Screen extends keyof AdminDrawerParamList> = 
  DrawerScreenProps<AdminDrawerParamList, Screen>;


/**
 * Helper type to allow global access to the main Stack navigation methods (e.g., in NavigationUtils).
 * This type allows navigating to any screen defined in RootStackParamList.
 */
export type RootStackNavigationProp = NavigationProp<RootStackParamList>;


/**
 * Export the RouteProp separately to access route params if needed.
 */
export type RootStackRouteProp<Screen extends keyof RootStackParamList> = 
  RouteProp<RootStackParamList, Screen>;