import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import Feather from 'react-native-vector-icons/Feather';
import LinearGradient from 'react-native-linear-gradient';

// --- UTILS IMPORTS ---
import { fontR, moderateScale, moderateScaleVertical } from '../../utils/responsive';
import { Fonts } from '../../utils/Constants'; // Assuming Fonts enum is here
// ---

// Placeholder screen imports (you will need to ensure these exist)
// import DriverSettingsScreen from '../../screens/driver_screens/DriverSettings';
// import LoginScreen from '../../screens/authScreens/LoginScreen'; 

// Custom component to be used in drawerContent prop
export default function SecurityCustomDrawer(props) {
    const { navigation } = props;

    // Function to handle navigation to screens registered in the main navigators
    const handleNavigation = (screenName, replace = false) => {
        navigation.closeDrawer(); 
        if (replace) {
            // Used for Logout: Navigates to LoginScreen and clears the navigation history
            navigation.replace(screenName); 
        } else {
            // Used for Settings: Navigates to the screen registered in the Drawer
            navigation.navigate(screenName); 
        }
    };

    return (
        <View style={styles.drawerContainer}>
            {/* Background Gradient */}
            <LinearGradient
                colors={['#ffffff', '#f0e3cc']}
                style={StyleSheet.absoluteFill}
            />
            
            {/* Custom Profile Header Section */}
            <View style={styles.profileSection}>
                {/* Placeholder Image */}
                <Image
                    source={{ uri: "https://via.placeholder.com/150" }}
                    style={styles.profileImage}
                />
                <Text style={styles.profileName}>Rutuja Hinge</Text>
                <Text style={styles.profileEmail}>rutuja@example.com</Text>
            </View>

            {/* Main Drawer Items (Only lists items explicitly defined in Drawer.Screen. You can use DrawerItemList if you want default items.) */}
            <DrawerContentScrollView {...props} contentContainerStyle={styles.scrollContainer}>
                {/* Placeholder for optional central menu items, if needed */}
            </DrawerContentScrollView>

            {/* Settings and Logout Buttons (Footer) */}
            <View style={styles.footerButtons}>
                {/* Settings Button */}
                <TouchableOpacity 
                    style={styles.footerItem} 
                    // NOTE: 'DriverSettings' must be registered in the Drawer Navigator
                    onPress={() => handleNavigation('DriverSettings')}
                >
                    <Feather name="settings" size={fontR(20)} color="#a65e36" style={styles.iconMargin} />
                    <Text style={styles.footerText}>Settings</Text>
                </TouchableOpacity>

                {/* Logout Button */}
                <TouchableOpacity 
                    style={styles.footerItem} 
                    // NOTE: 'LoginScreen' must be registered in the Drawer Navigator
                    onPress={() => handleNavigation('LoginScreen', true)}
                >
                    <Feather name="log-out" size={fontR(20)} color="#a65e36" style={styles.iconMargin} />
                    <Text style={styles.footerText}>Logout</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    drawerContainer: {
        flex: 1,
        // Ensures the footer stays at the bottom
        justifyContent: 'space-between', 
    },
    scrollContainer: {
        paddingTop: 0, // Ensure content starts right after the header
    },
    profileSection: {
        alignItems: "center",
        paddingTop: moderateScaleVertical(60),
        paddingBottom: moderateScaleVertical(30),
    },
    profileImage: {
        width: moderateScale(80),
        height: moderateScale(80),
        borderRadius: moderateScale(40),
        borderWidth: 2,
        borderColor: "#a65e36",
        marginBottom: moderateScaleVertical(10),
    },
    profileName: { 
        fontSize: fontR(18), 
        fontWeight: "bold", 
        color: "#a65e36",
        fontFamily: Fonts.SubCormorantGaramondBold,
    },
    profileEmail: { 
        fontSize: fontR(14), 
        color: "#7a5535", 
        marginTop: moderateScaleVertical(3),
        fontFamily: Fonts.RegularGeorgia,
    },
    footerButtons: {
        paddingHorizontal: moderateScale(20),
        paddingBottom: moderateScaleVertical(40),
        borderTopWidth: 1,
        borderColor: '#ddd',
    },
    footerItem: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: moderateScaleVertical(12),
    },
    iconMargin: { 
        marginRight: moderateScale(10) 
    },
    footerText: { 
        color: "#a65e36", 
        fontSize: fontR(16),
        fontFamily: Fonts.RegularGeorgia, 
    },
});