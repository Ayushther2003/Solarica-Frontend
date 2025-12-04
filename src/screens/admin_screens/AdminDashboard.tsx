import React, { useState, useRef } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    SafeAreaView,
    Animated,
    TouchableWithoutFeedback,
} from "react-native";
// --- Community CLI Imports ---
import Feather from 'react-native-vector-icons/Feather'; 
import LinearGradient from 'react-native-linear-gradient';

// --- UTILS IMPORTS ---
// Assuming Constants.tsx exports AppColors and Fonts, and Scaling.ts exports fontR, etc.
import { AppColors, Fonts } from '../../utils/Constants'; 
import { fontR, moderateScale, moderateScaleVertical } from '../../utils/responsive';
// ---

// Define the component to accept navigation prop from the parent navigator
const AdminDashboardScreen = ({ navigation }) => {
    // NOTE: This component implements a custom, animated sidebar.
    
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const drawerWidth = moderateScale(250); 
    const slideAnim = useRef(new Animated.Value(-drawerWidth)).current;
    const opacityAnim = useRef(new Animated.Value(0)).current;

    const toggleSidebar = () => {
        if (sidebarOpen) {
            Animated.parallel([
                Animated.timing(slideAnim, {
                    toValue: -drawerWidth, 
                    duration: 300,
                    useNativeDriver: false,
                }),
                Animated.timing(opacityAnim, {
                    toValue: 0,
                    duration: 300,
                    useNativeDriver: false,
                }),
            ]).start(() => setSidebarOpen(false));
        } else {
            setSidebarOpen(true);
            Animated.parallel([
                Animated.timing(slideAnim, {
                    toValue: 0,
                    duration: 300,
                    useNativeDriver: false,
                }),
                Animated.timing(opacityAnim, {
                    toValue: 1,
                    duration: 300,
                    useNativeDriver: false,
                }),
            ]).start();
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* MAIN CONTENT */}
            <View style={styles.mainContent}>
                <View style={styles.topbar}>
                    <TouchableOpacity onPress={toggleSidebar}>
                        <Feather name="menu" size={fontR(24)} color={AppColors.PRIMARY_COLOR} />
                    </TouchableOpacity>

                    {/* Apply Heading Font to Main Title */}
                    <Text style={styles.title}>Admin Dashboard</Text>

                    <TouchableOpacity>
                        <Feather name="bell" size={fontR(24)} color={AppColors.PRIMARY_COLOR} />
                    </TouchableOpacity>
                </View>

                <View style={styles.content}>
                    {/* Apply Subheading Font to Welcome Text */}
                    <Text style={styles.welcomeText}>
                        Welcome to the Admin Dashboard!
                    </Text>
                </View>
            </View>

            {/* OVERLAY */}
            {sidebarOpen && (
                <TouchableWithoutFeedback onPress={toggleSidebar}>
                    <Animated.View
                        style={[styles.overlay, { opacity: opacityAnim }]}
                    />
                </TouchableWithoutFeedback>
            )}

            {/* SIDEBAR */}
            {sidebarOpen && (
                <Animated.View
                    style={[styles.sidebar, { left: slideAnim, width: drawerWidth }]} 
                >
                    <LinearGradient
                        colors={[AppColors.CARD_BG_COLOR, AppColors.ACCENT_COLOR]} 
                        style={StyleSheet.absoluteFill}
                    />

                    {/* USER INFO */}
                    <View style={styles.userInfoVertical}>
                        <View style={styles.userIcon}>
                            <Feather name="user" size={fontR(48)} color={AppColors.PRIMARY_COLOR} />
                        </View>
                        <Text style={styles.userEmailVertical}>
                            purvajadhav9075@gmail.com
                        </Text>
                    </View>

                    {/* MENU LIST */}
                    <ScrollView style={styles.menu}>
                        <MenuItem navigation={navigation} toggleSidebar={toggleSidebar} icon="home" label="Dashboard" screen="AdminDashboard" />
                        <MenuItem navigation={navigation} toggleSidebar={toggleSidebar} icon="users" label="Driver Master" screen="DriverMasterScreen" />
                        <MenuItem navigation={navigation} toggleSidebar={toggleSidebar} icon="shield" label="Security Master" screen="SecurityMasterScreen" />
                        <MenuItem navigation={navigation} toggleSidebar={toggleSidebar} icon="truck" label="Vehicle Master" screen="VehicleMasterScreen" />
                        <MenuItem navigation={navigation} toggleSidebar={toggleSidebar} icon="activity" label="Current Activity" screen="ActivityScreen" />
                        <MenuItem navigation={navigation} toggleSidebar={toggleSidebar} icon="file-text" label="Requests" screen="RequestsScreen" />
                        <MenuItem navigation={navigation} toggleSidebar={toggleSidebar} icon="file-text" label="Reports" screen="ReportsScreen" />
                    </ScrollView>

                    {/* BOTTOM MENU */}
                    <View style={styles.bottomMenu}>
                        <MenuItem navigation={navigation} toggleSidebar={toggleSidebar} icon="bell-off" label="Notifications" screen="NotificationsScreen" />
                        <MenuItem navigation={navigation} toggleSidebar={toggleSidebar} icon="log-out" label="Logout" screen="LoginScreen" replace={true} />
                    </View>
                </Animated.View>
            )}
        </SafeAreaView>
    );
}

/* ---------------- MENU ITEM COMPONENT (Updated for RN Navigation) ---------------- */

function MenuItem({ navigation, toggleSidebar, icon, label, screen, replace = false }) {
    
    const handlePress = () => {
        toggleSidebar(); 
        if (replace) {
            // navigation.replace is used for Logout
            navigation.replace(screen);
        } else {
            // navigation.navigate is used for changing screens within the Stack
            navigation.navigate(screen); 
        }
    };

    return (
        <TouchableOpacity
            style={styles.menuItem}
            onPress={handlePress}
        >
            <Feather name={icon} size={fontR(20)} color={AppColors.PRIMARY_COLOR} style={{ marginRight: moderateScale(12) }} />
    
            <Text style={styles.menuItemText}>{label}</Text>
        </TouchableOpacity>
    );
}

/* ---------------- STYLES ---------------- */
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: AppColors.ACCENT_COLOR },

    mainContent: { flex: 1 },

    topbar: {
        height: moderateScaleVertical(56),
        paddingHorizontal: moderateScale(20),
        paddingTop: moderateScaleVertical(16),
        backgroundColor: AppColors.ACCENT_COLOR,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottomWidth: moderateScale(1),
        borderColor: AppColors.offColor,
    },

    title: {
        color: AppColors.PRIMARY_COLOR,
        fontSize: fontR(20),
        fontWeight: "bold",
        fontFamily: Fonts.SubCormorantGaramondRegular
    },

    content: {
        padding: moderateScale(20),
    },
    welcomeText: {
        color: AppColors.PRIMARY_COLOR, 
        fontSize: fontR(18),
        fontFamily: Fonts.SubCormorantGaramondBold,
    },

    sidebar: {
        position: "absolute",
        top: 0,
        bottom: 0,
        padding: moderateScale(20),
        justifyContent: "space-between",
        shadowColor: AppColors.background, 
        shadowOpacity: 0.3,
        shadowOffset: { width: moderateScale(3), height: 0 },
        shadowRadius: moderateScale(5),
        elevation: 10,
        zIndex: 10,
    },

    overlay: {
        position: "absolute",
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: "rgba(0,0,0,0.6)", 
        zIndex: 5, 
    },

    userInfoVertical: {
        alignItems: "center",
        marginBottom: moderateScaleVertical(30),
    },

    userEmailVertical: {
        marginTop: moderateScaleVertical(10),
        textAlign: "center",
        color: AppColors.PRIMARY_COLOR,
        fontWeight: "600",
        fontSize: fontR(14),
        // 🎯 Applied Regular Font
        fontFamily: Fonts.RegularGeorgia,
    },

    userIcon: {
        backgroundColor: AppColors.GRADIENT_END_COLOR, 
        borderRadius: moderateScale(50),
        padding: moderateScale(12),
    },

    menu: { flexGrow: 1 },

    bottomMenu: { marginTop: moderateScaleVertical(20) },

    menuItem: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: moderateScaleVertical(10),
        borderRadius: moderateScale(8),
        paddingHorizontal: moderateScale(10),
        marginBottom: moderateScaleVertical(6),
    },

    menuItemText: {
        color: AppColors.PRIMARY_COLOR,
        fontWeight: "600",
        fontSize: fontR(16),
        // 🎯 Applied Subheading Font
        fontFamily: Fonts.HeadingPlayfair, 
    },
});

export default AdminDashboardScreen;