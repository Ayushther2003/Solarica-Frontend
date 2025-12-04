import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';

// --- UTILS IMPORTS ---
import { AppColors, Fonts } from '../../utils/Constants';
import { fontR, moderateScale, moderateScaleVertical } from '../../utils/responsive';
// ---

// Helper component for a clickable setting row
const SettingItem = ({ icon, label, onPress, last = false }) => (
    <TouchableOpacity style={[styles.itemContainer, last && styles.lastItem]} onPress={onPress}>
        <Feather name={icon} size={fontR(20)} color={AppColors.PRIMARY_COLOR} style={styles.icon} />
        <Text style={styles.itemLabel}>{label}</Text>
        <Feather name="chevron-right" size={fontR(18)} color={AppColors.LABEL_ACCENT_COLOR} />
    </TouchableOpacity>
);

export default function DriverSettings({ navigation }) {

    // Handlers for settings actions
    const handleProfileEdit = () => navigation.navigate('DriverProfileEdit'); // Assuming you have this screen
    const handleChangePassword = () => navigation.navigate('ChangePassword');
    const handleLogout = () => navigation.replace('LoginScreen');
    const handleViewTerms = () => alert('Showing Terms & Conditions');
    
    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>

                {/* Header (Optional: If you need a quick title, but often handled by Navigator) */}
                <Text style={styles.headerTitle}>Settings</Text>

                {/* --- Section 1: Account --- */}
                <Text style={styles.sectionTitle}>Account</Text>
                <View style={styles.sectionCard}>
                    <SettingItem 
                        icon="user" 
                        label="Edit Profile" 
                        onPress={handleProfileEdit} 
                    />
                    <SettingItem 
                        icon="lock" 
                        label="Change Password" 
                        onPress={handleChangePassword} 
                    />
                </View>

                {/* --- Section 2: Preferences --- */}
                <Text style={styles.sectionTitle}>Preferences</Text>
                <View style={styles.sectionCard}>
                    <SettingItem 
                        icon="bell" 
                        label="Notification Settings" 
                        onPress={() => alert('Manage notifications')} 
                    />
                    <SettingItem 
                        icon="map" 
                        label="Map & Navigation Options" 
                        onPress={() => alert('Manage map preferences')} 
                        last={true}
                    />
                </View>
                
                {/* --- Section 3: Legal & Support --- */}
                <Text style={styles.sectionTitle}>Legal & Support</Text>
                <View style={styles.sectionCard}>
                    <SettingItem 
                        icon="file-text" 
                        label="Terms & Conditions" 
                        onPress={handleViewTerms} 
                    />
                    <SettingItem 
                        icon="info" 
                        label="App Version (1.0.0)" 
                        onPress={() => alert('App version details')} 
                        last={true}
                    />
                </View>
                
                {/* --- Logout Button --- */}
                <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                    <Feather name="log-out" size={fontR(18)} color={AppColors.CARD_BG_COLOR} />
                    <Text style={styles.logoutText}>Log Out</Text>
                </TouchableOpacity>

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: AppColors.ACCENT_COLOR, // Light background
    },
    scrollContent: {
        paddingHorizontal: moderateScale(20),
        paddingVertical: moderateScaleVertical(20),
    },
    headerTitle: {
        fontSize: fontR(24),
        fontFamily: Fonts.HeadingPlayfair,
        color: AppColors.PRIMARY_COLOR,
        marginBottom: moderateScaleVertical(15),
    },
    sectionTitle: {
        fontSize: fontR(16),
        fontFamily: Fonts.SubCormorantGaramondBold,
        color: AppColors.LABEL_ACCENT_COLOR,
        marginTop: moderateScaleVertical(15),
        marginBottom: moderateScaleVertical(8),
    },
    sectionCard: {
        backgroundColor: AppColors.CARD_BG_COLOR,
        borderRadius: moderateScale(10),
        borderWidth: 1,
        borderColor: AppColors.offColor,
        overflow: 'hidden',
    },
    itemContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: moderateScaleVertical(12),
        paddingHorizontal: moderateScale(15),
        borderBottomWidth: 1,
        borderColor: AppColors.offColor,
        backgroundColor: AppColors.CARD_BG_COLOR,
    },
    lastItem: {
        borderBottomWidth: 0,
    },
    icon: {
        marginRight: moderateScale(15),
    },
    itemLabel: {
        flex: 1,
        fontSize: fontR(16),
        fontFamily: Fonts.SubCormorantGaramondRegular,
        color: AppColors.black, // Assuming black is a dark text color
    },
    // --- Logout Button Styles ---
    logoutButton: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: AppColors.DELETE_ACCENT_COLOR, // Red for logout
        borderRadius: moderateScale(10),
        paddingVertical: moderateScaleVertical(15),
        marginTop: moderateScaleVertical(30),
        elevation: 3,
    },
    logoutText: {
        color: AppColors.CARD_BG_COLOR,
        fontSize: fontR(16),
        fontFamily: Fonts.SubCormorantGaramondBold,
        marginLeft: moderateScale(8),
    },
});