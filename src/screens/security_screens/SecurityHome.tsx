import React from "react";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Image,
    StyleSheet as RNStyleSheet,
    SafeAreaView,
} from "react-native";
// --- Community CLI Imports ---
import LinearGradient from "react-native-linear-gradient";
import Feather from 'react-native-vector-icons/Feather';

// --- UTILS IMPORTS ---
// Re-importing utilities needed for the component to function correctly
import { Fonts } from '../../utils/Constants'; 
import { fontR } from '../../utils/responsive'; 
// 🎯 FIX: Import the global navigation function from your utilities
import { navigate } from '../../utils/NavigationUtils'; 
// ---

export default function SecurityHome({ navigation }) { 

    const openDrawer = () => {
        // This uses the navigation prop provided by the Drawer Navigator
        navigation.openDrawer();
    };

    // 🎯 FIX: The handleStartRide function now calls the imported global utility 'navigate'
    const handleStartRide = () => {
        // Use the imported global navigate function to go to the StartRide screen
        navigate('StartRide');
    };

    return (
        <SafeAreaView style={styles.container}> 
            {/* Background */}
            <LinearGradient
                colors={["#ffffff", "#f0e3cc"]}
                style={RNStyleSheet.absoluteFill}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
            />

            {/* Header (Custom) */}
            <View style={styles.header}>
                <TouchableOpacity onPress={openDrawer} style={styles.menuButton}>
                    <Feather name="menu" size={fontR(24)} color="#a65e36" /> 
                </TouchableOpacity> 
                <Text style={styles.title}>Security Dashboard</Text>
            </View>

            {/* Body */}
            <View style={styles.body}>
                {/* Welcome */}
                <View style={styles.centerWelcome}>
                    <Text style={styles.centerWelcomeText}>Welcome Sarang!</Text>
                </View>

                {/* Profile Card (Stacked Layout) */}
                <LinearGradient
                    colors={['#ffffff', '#f0e3cc']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.driverCard}
                >
                    {/* Image Centered at Top */}
                    <Image
                        source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQs_NdtJ9PQ8hHBuy_YY40RR2S2AVn3LmaGLA&s" }}
                        style={styles.driverImage}
                    />
                    
                    <View style={styles.detailsSection}>
                        <Text style={styles.driverName}>Sarang Thakre</Text>
                        
                        {/* Detail Row 1 */}
                        <View style={styles.detailRow}>
                            <View style={styles.detailCol}>
                                <Text style={styles.label}>Email</Text>
                                <Text style={styles.value}>rutuja@example.com</Text>
                            </View>
                            <View style={styles.detailCol}>
                                <Text style={styles.label}>Mobile</Text>
                                <Text style={styles.value}>9876543210</Text>
                            </View>
                        </View>
                        
                  
                    </View>
                </LinearGradient>

                {/* Action Buttons - ROW 1: Mark Attendance & Checkout */}
                <View style={styles.buttonRow}> 
                    <LinearGradient
                        colors={["#f09819", "#ff512f"]} 
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.actionButton}
                    >
                        <TouchableOpacity style={styles.actionButtonTouch} onPress={() => {/* Handle Attendance */}}>
                            <Text style={styles.buttonText}>Mark Attendance</Text>
                        </TouchableOpacity>
                    </LinearGradient>

                    <LinearGradient
                        colors={["#f09819", "#ff512f"]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.actionButton}
                    >
                        <TouchableOpacity style={styles.actionButtonTouch} onPress={() => {/* Handle Checkout */}}>
                            <Text style={styles.buttonText}>Checkout</Text>
                        </TouchableOpacity>
                    </LinearGradient>
                </View>

                {/* Action Buttons - ROW 2: Report Maintenance & Analytics */}
                <View style={styles.secondButtonRow}> 
                    <LinearGradient
                        colors={["#f09819", "#ff512f"]} 
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.actionButton}
                    >
                        <TouchableOpacity style={styles.actionButtonTouch} onPress={() => {/* Handle Button 3 */}}>
                            <Text style={styles.buttonText}>Report Maintenance</Text>
                        </TouchableOpacity>
                    </LinearGradient>

                    <LinearGradient
                        colors={["#f09819", "#ff512f"]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.actionButton}
                    >
                        <TouchableOpacity style={styles.actionButtonTouch} onPress={() => {/* Handle Button 4 */}}>
                            <Text style={styles.buttonText}>Report</Text>
                        </TouchableOpacity>
                    </LinearGradient>
                </View>


                {/* Start Ride Button at Bottom */}
                <LinearGradient
                    colors={["#4CAF50", "#388E3C"]} // Green gradient for "Start"
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.startRideContainer}
                >
                    <TouchableOpacity style={styles.startRideButton} onPress={handleStartRide}>
                        <Feather name="navigation" size={fontR(20)} color="#fff" style={{ marginRight: 8 }} />
                        <Text style={styles.startRideText}>Start New Ride</Text>
                    </TouchableOpacity>
                </LinearGradient>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#ffffff" },

    header: {
        height: 70,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        paddingTop: 25,
    },
    menuButton: {
        position: "absolute",
        left: 15,
        top: 10,
        padding: 10,
        paddingTop: 25,
    },
    title: {
        color: "#a65e36",
        fontSize: fontR(22), // Scaled font
        fontWeight: "bold",
        fontFamily: Fonts.HeadingPlayfair, // Applied Font
    },
    body: {
        flex: 1,
        padding: 20,
    },
    centerWelcome: { 
        alignItems: "center", 
        marginBottom: 20 
    },
    centerWelcomeText: {
        fontSize: fontR(22), // Scaled font
        color: "#a65e36",
        fontWeight: "bold",
        fontFamily: Fonts.SubCormorantGaramondBold, // Applied Font
    },
    
    // --- PROFILE CARD STYLES ---
    driverCard: {
        borderRadius: 14,
        padding: 18,
        elevation: 5,
        borderWidth: 1,
        borderColor: "#d9b89c",
        alignItems: 'center', // Center content horizontally (for stacked layout)
    },
    driverImage: {
        width: fontR(90), // Scaled dimension
        height: fontR(90), // Scaled dimension
        borderRadius: 50,
        borderWidth: 3,
        borderColor: "#a65e36",
        marginBottom: 15,
    },
    detailsSection: {
        width: '100%',
        alignItems: 'flex-start',
    },
    driverName: {
        fontSize: fontR(20), // Scaled font
        fontWeight: "bold",
        color: "#a65e36",
        marginBottom: 10,
        textAlign: 'center',
        width: '100%',
        fontFamily: Fonts.SubCormorantGaramondBold, // Applied Font
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        marginBottom: 8,
    },
    detailCol: {
        width: '48%',
    },
    label: {
        color: "#a65e36",
        fontWeight: "600",
        marginTop: 3,
        fontSize: fontR(13), // Scaled font
        fontFamily: Fonts.RegularGeorgia, // Applied Font
    },
    value: {
        color: "#6e4a2c",
        fontSize: fontR(14), // Scaled font
        marginBottom: 3,
        fontFamily: Fonts.SubEBGaramondRegular, // Applied Font
    },
    // --- BUTTONS ---
    buttonRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 25, // First row has top margin
    },
    // New style for the second row to separate it from the first
    secondButtonRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 15, // Smaller top margin for separation
    },
    actionButton: {
        flex: 1,
        marginHorizontal: 5,
        borderRadius: 10,
        overflow: 'hidden',
    },
    actionButtonTouch: { 
        paddingVertical: 12, 
        width: '100%', 
        alignItems: 'center' 
    },
    buttonText: { 
        // FIX: Reduced font size to ensure "Report Maintenance" fits without wrapping
        color: "#fff", 
        fontSize: fontR(14), // Changed from 16 to 14
        fontWeight: "bold" 
    },
    // --- START RIDE BUTTON ---
    startRideContainer: {
        borderRadius: 10,
        marginTop: 30,
        elevation: 8,
        overflow: 'hidden',
    },
    startRideButton: {
        flexDirection: 'row',
        paddingVertical: 18,
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
    },
    startRideText: {
        color: '#fff',
        fontSize: fontR(18), // Scaled font
        fontWeight: 'bold',
        fontFamily: Fonts.HeadingPlayfair, // Applied Font
    }
});