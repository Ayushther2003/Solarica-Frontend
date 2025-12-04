import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    TouchableOpacity,
    ScrollView,
    PermissionsAndroid,
    Platform,
    Alert,
    ActionSheetIOS,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import * as ImagePicker from 'react-native-image-picker'; 

// --- VEHICLE DATA ---
export const VEHICLES = [
    { id: 'V001', number: 'MH12 A 4567', name: 'Tata Ace (Small)' },
    { id: 'V002', number: 'MH14 B 8901', name: 'Ashok Leyland (Medium)' },
    { id: 'V003', number: 'MH02 C 2345', name: 'Eicher Pro (Large)' },
    { id: 'V004', number: 'MH11 D 6789', name: 'Mahindra Loadking' },
];

// --- UTILS IMPORTS ---
// Assuming these are custom scaling functions and constants
import { fontR, moderateScale, moderateScaleVertical } from '../../utils/responsive'; 
import { AppColors, Fonts } from '../../utils/Constants'; 
// ---

// --- HELPER COMPONENTS ---

// 🎯 Vehicle Selection Dropdown Component
const VehicleSelector = ({ selectedVehicle, onSelect }) => {
    // Helper to display a cleaner vehicle identifier
    const displayValue = selectedVehicle 
        ? `${selectedVehicle.number} - ${selectedVehicle.name}` 
        : 'Tap to Select Vehicle';

    // Simple cross-platform selection dialog
    const showVehiclePicker = () => {
        const options = VEHICLES.map(v => `${v.number} - ${v.name}`);
        options.push('Cancel'); // Add cancel option

        if (Platform.OS === 'ios') {
            // Use ActionSheetIOS for a native look on iOS
            ActionSheetIOS.showActionSheetWithOptions(
                {
                    options: options,
                    cancelButtonIndex: options.length - 1,
                },
                (buttonIndex) => {
                    if (buttonIndex < options.length - 1) {
                        onSelect(VEHICLES[buttonIndex]);
                    }
                }
            );
        } else {
            // Use Alert on Android/other platforms
            const actions = VEHICLES.map((v, index) => ({
                text: `${v.number} - ${v.name}`,
                onPress: () => onSelect(v),
            }));
            Alert.alert("Select Vehicle", "Choose your vehicle from the list:", [
                ...actions,
                { text: "Cancel", style: "cancel" }
            ]);
        }
    };

    return (
        <TouchableOpacity style={styles.vehicleSelectorBox} onPress={showVehiclePicker}>
            {/* 🔄 Changed from truck to car icon */}
            <MaterialIcons name="local-shipping" size={fontR(22)} color={AppColors.PRIMARY_COLOR} /> 
            <View style={styles.selectorTextView}>
                <Text style={styles.selectorLabel}>Current Vehicle</Text>
                <Text style={styles.selectorValue} numberOfLines={1}>
                    {displayValue}
                </Text>
            </View>
            <MaterialIcons name="arrow-drop-down" size={fontR(30)} color={AppColors.inactive} />
        </TouchableOpacity>
    );
};

// Component for the image upload boxes
const ImageUploadBox = ({ label, icon, onPress, uri }) => (
    <TouchableOpacity 
        style={[styles.imageBox, uri && styles.imageBoxCompleted]}
        onPress={onPress}
        activeOpacity={0.7}
    >
        <Feather name={icon} size={fontR(30)} color={uri ? AppColors.white : AppColors.PRIMARY_COLOR} /> 
        <Text style={[styles.imageBoxText, uri && styles.imageBoxTextCompleted]}>{label}</Text>
        {/* Visual feedback for completion */}
        {uri && <MaterialIcons name="check-circle" size={fontR(24)} color="#fff" style={styles.checkIcon} />}
    </TouchableOpacity>
);

// Component for the location input/display
const LocationInput = ({ label, value, iconName, onPress }) => (
    <TouchableOpacity style={styles.locationInput} onPress={onPress} activeOpacity={0.8}>
        <Feather name={iconName} size={fontR(20)} color={AppColors.PRIMARY_COLOR} style={styles.locationIcon} />
        <View style={styles.locationTextView}>
            <Text style={styles.locationLabel}>{label}</Text>
            <Text style={styles.locationValue} numberOfLines={1}>
                {value || 'Tap to Select Location'}
            </Text>
        </View>
        <MaterialIcons name="chevron-right" size={fontR(24)} color={AppColors.inactive} />
    </TouchableOpacity>
);
// --- END HELPER COMPONENTS ---


export default function StartRideScreen({ navigation }) {
    // States for vehicle info
    const [selectedVehicle, setSelectedVehicle] = useState(null); 
    const [vehiclePhotoUri, setVehiclePhotoUri] = useState(null);
    const [meterPhotoUri, setMeterPhotoUri] = useState(null);

    // States for route info
    const [startLocation, setStartLocation] = useState(null);
    const [endLocation, setEndLocation] = useState(null);

    // --- Image Picker Logic ---
    const requestCameraPermission = async () => {
        if (Platform.OS === 'android') {
            try {
                const granted = await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.CAMERA,
                    {
                        title: "Camera Permission",
                        message: "App needs camera access to take photos.",
                        buttonNeutral: "Ask Me Later",
                        buttonNegative: "Cancel",
                        buttonPositive: "OK"
                    }
                );
                return granted === PermissionsAndroid.RESULTS.GRANTED;
            } catch (err) {
                console.warn(err);
                return false;
            }
        }
        return true; 
    };

    const handleCameraLaunch = async (setter) => {
        if (!(await requestCameraPermission())) {
            Alert.alert("Permission Denied", "Camera permission is required to take a photo.");
            return;
        }

        ImagePicker.launchCamera(
            { mediaType: 'photo', quality: 0.5 },
            (response) => {
                if (response.didCancel) return;
                if (response.errorCode) {
                    Alert.alert("Error", response.errorMessage);
                    return;
                }
                if (response.assets && response.assets.length > 0) {
                    setter(response.assets[0].uri);
                }
            }
        );
    };

    const handleGalleryLaunch = (setter) => {
        ImagePicker.launchImageLibrary(
            { mediaType: 'photo', quality: 0.5 },
            (response) => {
                if (response.didCancel) return;
                if (response.errorCode) {
                    Alert.alert("Error", response.errorMessage);
                    return;
                }
                if (response.assets && response.assets.length > 0) {
                    setter(response.assets[0].uri);
                }
            }
        );
    };

    const promptImageSelection = (setter) => {
        Alert.alert(
            "Upload Photo",
            "How would you like to upload the photo?",
            [
                {
                    text: "Take Photo",
                    onPress: () => handleCameraLaunch(setter),
                    style: 'default',
                },
                {
                    text: "Choose from Gallery",
                    onPress: () => handleGalleryLaunch(setter),
                    style: 'default',
                },
                {
                    text: "Cancel",
                    style: "cancel"
                }
            ],
            { cancelable: true }
        );
    };
    // --- End Image Picker Logic ---


    const openMapSelector = (setter) => {
        const mockAddress = setter === setStartLocation 
            ? "Driver's Current Location (Selected)" 
            : "Customer Drop-off Point (Selected)";
        
        Alert.alert("Location Selected", `Location set to: ${mockAddress}`);
        setter(mockAddress);
    };

    const handleStartRideSubmit = () => {
        if (!selectedVehicle) {
             Alert.alert("Missing Info", "Please select a vehicle first.");
             return;
        }

        if (!vehiclePhotoUri || !meterPhotoUri) {
             Alert.alert("Missing Photos", "Please upload both Vehicle and Meter photos before starting the ride.");
             return;
        }

        if (!startLocation || !endLocation) {
             Alert.alert("Missing Route", "Please select both Start and End locations.");
             return;
        }
        
        // This is where you would send data to your backend
        Alert.alert(
            "Ride Initiation Successful", 
            `Starting ride with ${selectedVehicle.name} (${selectedVehicle.number}) from ${startLocation} to ${endLocation}.`
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.customHeader}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <MaterialIcons name="arrow-back" size={fontR(26)} color={AppColors.PRIMARY_COLOR} />
                </TouchableOpacity>
                <Text style={styles.customHeaderText}>Start New Ride</Text>
                <View style={styles.headerRight}>
                    <Text style={styles.driverName}>Sarang</Text>
                    <Feather name="user" size={fontR(24)} color={AppColors.PRIMARY_COLOR} />
                </View>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>

                {/* --- Section 1: Vehicle Selection --- */}
                <View style={styles.sectionCard}>
                    {/* 🔄 Changed icon description */}
                    <Text style={styles.sectionTitle}>Vehicle Details 🚚</Text> 
                    
                    <VehicleSelector 
                        selectedVehicle={selectedVehicle}
                        onSelect={setSelectedVehicle}
                    />

                    <View style={styles.uploadRow}>
                        {/* Upload Vehicle Photo */}
                        <ImageUploadBox 
                            label="Vehicle Photo" 
                            // 🔄 Changed icon from 'truck' to 'box' for a general delivery vehicle look
                            icon="box" 
                            uri={vehiclePhotoUri}
                            onPress={() => promptImageSelection(setVehiclePhotoUri)} 
                        />
                        
                        {/* Upload Meter Photo (kept 'activity' or 'image' for a different icon) */}
                        <ImageUploadBox 
                            label="Meter Reading" 
                            icon="activity" 
                            uri={meterPhotoUri}
                            onPress={() => promptImageSelection(setMeterPhotoUri)} 
                        />
                    </View>
                </View>

                {/* --- Section 2: Route Details --- */}
                <View style={styles.sectionCard}>
                    <Text style={styles.sectionTitle}>Route Details 📍</Text>
                    
                    {/* Start Location Input */}
                    <LocationInput
                        label="Departure Location"
                        value={startLocation}
                        iconName="map-pin"
                        onPress={() => openMapSelector(setStartLocation)}
                    />
                    
                    {/* End Location Input */}
                    <LocationInput
                        label="Destination Location"
                        value={endLocation}
                        iconName="flag"
                        onPress={() => openMapSelector(setEndLocation)}
                    />
                </View>

                {/* 🎯 Attractive Start Ride Button with Animation potential */}
                <LinearGradient
                    colors={['#4CAF50', '#388E3C']} 
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.startButtonGradient}
                >
                    <TouchableOpacity 
                        style={styles.startButton} 
                        onPress={handleStartRideSubmit}
                        activeOpacity={0.8} 
                    >
                        {/* 🔄 Changed from 'chevrons-right' to 'local-shipping' for a clearer ride start icon */}
                        <MaterialIcons name="local-shipping" size={fontR(24)} color={AppColors.CARD_BG_COLOR} style={{ marginRight: moderateScale(10) }} /> 
                        <Text style={styles.startButtonText}>Start Ride</Text>
                    </TouchableOpacity>
                </LinearGradient>
            </ScrollView>
        </SafeAreaView>
    );
}

// --- STYLES (Kept as is for consistency) ---
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5', 
    },
    scrollContent: {
        padding: moderateScale(20),
        paddingBottom: moderateScaleVertical(40),
    },
    // --- Header Styles ---
    customHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: moderateScale(20),
        paddingVertical: moderateScaleVertical(12),
        backgroundColor: '#fff',
        elevation: 2,
        shadowColor: AppColors.black,
        shadowOpacity: 0.08,
        shadowRadius: 3,
        shadowOffset: { width: 0, height: 1 },
    },
    backButton: {
        paddingRight: moderateScale(10),
    },
    customHeaderText: {
        fontSize: fontR(20),
        fontFamily: Fonts.HeadingPlayfair,
        color: AppColors.PRIMARY_COLOR,
        flex: 1, 
        textAlign: 'center',
        marginLeft: moderateScale(-40), 
    },
    headerRight: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    driverName: {
        marginRight: moderateScale(8),
        fontSize: fontR(14),
        fontFamily: Fonts.RegularGeorgia,
        color: AppColors.black,
    },
    // --- Card/Section Styles ---
    sectionCard: {
        backgroundColor: AppColors.CARD_BG_COLOR,
        borderRadius: moderateScale(15), 
        padding: moderateScale(18),
        marginBottom: moderateScaleVertical(20),
        elevation: 6, 
        shadowColor: AppColors.PRIMARY_COLOR, 
        shadowOpacity: 0.1,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },
    },
    sectionTitle: {
        fontSize: fontR(18),
        fontFamily: Fonts.SubCormorantGaramondBold,
        color: AppColors.PRIMARY_COLOR,
        marginBottom: moderateScaleVertical(15),
    },
    // --- Vehicle Selector Styles ---
    vehicleSelectorBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: AppColors.white,
        padding: moderateScale(15),
        borderRadius: moderateScale(10),
        marginBottom: moderateScaleVertical(15),
        borderWidth: 1,
        borderColor: AppColors.LABEL_ACCENT_COLOR,
    },
    selectorTextView: {
        flex: 1,
        marginLeft: moderateScale(10),
    },
    selectorLabel: {
        fontSize: fontR(12),
        color: AppColors.LABEL_ACCENT_COLOR,
        fontFamily: Fonts.RegularGeorgia,
    },
    selectorValue: {
        fontSize: fontR(16),
        color: AppColors.black,
        fontFamily: Fonts.SubEBGaramondRegular,
        fontWeight: '600',
    },
    // --- Image Upload Styles ---
    uploadRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: moderateScaleVertical(10),
    },
    imageBox: {
        width: '48%',
        height: moderateScaleVertical(110),
        backgroundColor: AppColors.ACCENT_COLOR,
        borderRadius: moderateScale(10),
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: AppColors.LABEL_ACCENT_COLOR,
        position: 'relative',
    },
    imageBoxCompleted: {
        backgroundColor: '#4CAF50', 
        borderColor: '#388E3C',
    },
    imageBoxText: {
        fontSize: fontR(13),
        marginTop: moderateScaleVertical(5),
        color: AppColors.PRIMARY_COLOR,
        fontFamily: Fonts.RegularGeorgia,
        fontWeight: 'bold',
    },
    imageBoxTextCompleted: {
        color: AppColors.white, 
    },
    checkIcon: {
        position: 'absolute',
        top: moderateScale(8),
        right: moderateScale(8),
    },

    // --- Location Styles ---
    locationInput: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: AppColors.white,
        padding: moderateScale(15),
        borderRadius: moderateScale(10),
        marginBottom: moderateScaleVertical(10),
        borderWidth: 1,
        borderColor: AppColors.offColor,
        elevation: 1,
    },
    locationIcon: {
        marginRight: moderateScale(12),
    },
    locationTextView: {
        flex: 1,
    },
    locationLabel: {
        fontSize: fontR(12),
        color: AppColors.LABEL_ACCENT_COLOR,
        fontFamily: Fonts.RegularGeorgia,
    },
    locationValue: {
        fontSize: fontR(15),
        color: AppColors.black,
        fontFamily: Fonts.SubEBGaramondRegular,
    },
    // --- Start Button Styles ---
    startButtonGradient: {
        borderRadius: moderateScale(12),
        marginTop: moderateScaleVertical(30),
        elevation: 8,
        shadowColor: '#4CAF50',
        shadowOpacity: 0.5,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 5 },
    },
    startButton: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: moderateScaleVertical(18),
    },
    startButtonText: {
        fontSize: fontR(18),
        color: AppColors.CARD_BG_COLOR,
        fontWeight: 'bold',
        fontFamily: Fonts.HeadingPlayfair,
        textTransform: 'uppercase',
    },
});