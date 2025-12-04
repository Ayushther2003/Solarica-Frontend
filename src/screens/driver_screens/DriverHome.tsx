import React from "react";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Image,
    StyleSheet as RNStyleSheet,
    SafeAreaView,
    ScrollView, // Added ScrollView for better layout flexibility
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Feather from 'react-native-vector-icons/Feather';

// --- UTILS IMPORTS ---
import { Fonts } from '../../utils/Constants'; 
import { fontR } from '../../utils/responsive'; 
import { navigate } from '../../utils/NavigationUtils'; 
// ---

export default function DriverHome({ navigation }) { 

    const openDrawer = () => {
        // Uses the navigation prop provided by the Drawer Navigator
        navigation.openDrawer();
    };

    const handleStartRide = () => {
        // Uses the imported global utility function
        navigate('StartRideScreen'); // Assuming the stack name is 'StartRideScreen'
    };

    // Placeholder actions for the grid buttons
    const handleAction = (route: string) => {
        // You would typically navigate to a screen like 'MaintenanceReport'
        console.log(`Navigating to: ${route}`);
        // navigate(route); 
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
                <Text style={styles.title}>Driver Dashboard</Text>
            </View>
            
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <View style={styles.body}>
                    {/* Welcome */}
                    <View style={styles.centerWelcome}>
                        <Text style={styles.centerWelcomeText}>Welcome Rutuja!</Text>
                    </View>

                    {/* Profile Card */}
                    <LinearGradient
                        colors={['#ffffff', '#f0e3cc']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.driverCard}
                    >
                        <Image
                            source={{ uri: "https://placehold.co/90x90/a65e36/fff?text=R" }}
                            style={styles.driverImage}
                        />
                        
                        <View style={styles.detailsSection}>
                            <Text style={styles.driverName}>Rutuja Hinge</Text>
                            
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
                            
                            {/* Detail Row 2 */}
                            <View style={styles.detailRow}>
                                <View style={styles.detailCol}>
                                    <Text style={styles.label}>Active Rides</Text>
                                    <Text style={styles.value}>4</Text>
                                </View>
                                <View style={styles.detailCol}>
                                    <Text style={styles.label}>Total Rides</Text>
                                    <Text style={styles.value}>25</Text>
                                </View>
                            </View>
                        </View>
                    </LinearGradient>

                    {/* Action Buttons Grid */}
                    <View style={styles.actionGrid}>
                        {/* Button 1: Mark Attendance */}
                        <GradientActionButton 
                            title="Mark Attendance" 
                            onPress={() => handleAction('Attendance')}
                            colors={["#f09819", "#ff512f"]}
                        />
                        {/* Button 2: Checkout */}
                        <GradientActionButton 
                            title="Checkout" 
                            onPress={() => handleAction('Checkout')}
                            colors={["#f09819", "#ff512f"]}
                        />
                        {/* Button 3: Report Maintenance */}
                        <GradientActionButton 
                            title="Report Maintenance" 
                            onPress={() => handleAction('MaintenanceReport')}
                            colors={["#f09819", "#ff512f"]}
                        />
                        {/* Button 4: Report */}
                        <GradientActionButton 
                            title="Analytics Report" 
                            onPress={() => handleAction('DriverAnalytics')}
                            colors={["#f09819", "#ff512f"]}
                        />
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
            </ScrollView>
        </SafeAreaView>
    );
}

// --- Helper Component for Grid Buttons ---
const GradientActionButton = ({ title, onPress, colors }) => (
    <LinearGradient
        colors={colors} 
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.actionButtonWrapper}
    >
        <TouchableOpacity style={styles.actionButtonTouch} onPress={onPress}>
            <Text style={styles.buttonText}>{title}</Text>
        </TouchableOpacity>
    </LinearGradient>
);
// ------------------------------------------

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#ffffff" },
    scrollContent: {
        flexGrow: 1,
        paddingBottom: 20,
    },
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
        fontSize: fontR(22),
        fontWeight: "bold",
        fontFamily: Fonts.HeadingPlayfair,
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
        fontSize: fontR(22),
        color: "#a65e36",
        fontWeight: "bold",
        fontFamily: Fonts.SubCormorantGaramondBold,
    },
    
    // --- PROFILE CARD STYLES ---
    driverCard: {
        borderRadius: 14,
        padding: 18,
        elevation: 5,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 5,
        shadowOffset: { width: 0, height: 2 },
        borderWidth: 1,
        borderColor: "#d9b89c",
        alignItems: 'center',
        marginBottom: 30,
    },
    driverImage: {
        width: fontR(90),
        height: fontR(90),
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
        fontSize: fontR(20),
        fontWeight: "bold",
        color: "#a65e36",
        marginBottom: 10,
        textAlign: 'center',
        width: '100%',
        fontFamily: Fonts.SubCormorantGaramondBold,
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
        fontSize: fontR(13),
        fontFamily: Fonts.RegularGeorgia,
    },
    value: {
        color: "#6e4a2c",
        fontSize: fontR(14),
        marginBottom: 3,
        fontFamily: Fonts.SubEBGaramondRegular,
    },
    
    // --- GRID BUTTONS ---
    actionGrid: {
        flexDirection: "row",
        flexWrap: 'wrap',
        justifyContent: "space-between",
        marginBottom: 30,
    },
    actionButtonWrapper: {
        width: '48%', // Allows two buttons per row with space in between
        marginVertical: 8,
        borderRadius: 10,
        overflow: 'hidden',
        elevation: 4,
    },
    actionButtonTouch: { 
        paddingVertical: 15, // Increased padding for better touch target
        width: '100%', 
        alignItems: 'center' 
    },
    buttonText: { 
        color: "#fff", 
        fontSize: fontR(14), 
        fontWeight: "bold" 
    },

    // --- START RIDE BUTTON ---
    startRideContainer: {
        borderRadius: 10,
        // Aligns with the overall flex flow below the scrollable content
        marginTop: 10,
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
        fontSize: fontR(18),
        fontWeight: 'bold',
        fontFamily: Fonts.HeadingPlayfair,
    }
});