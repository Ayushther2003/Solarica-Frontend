// @ts-nocheck
import React, { useState } from "react";
import {
    Dimensions,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
    SafeAreaView, // Added SafeAreaView for better structure
} from "react-native";
// --- Community CLI Imports ---
import Feather from 'react-native-vector-icons/Feather'; // Standard React Native Vector Icons
import LinearGradient from 'react-native-linear-gradient'; // Standard React Native Linear Gradient
// ---

// FIX: Update imports to reflect standard RN project structure
import AddVehicleM from "../../modals/admin/vehicleMaster/AddVehicleM";
import DeleteM from "../../modals/admin/vehicleMaster/DeleteM";
import VehicleDetailsM from "../../modals/admin/vehicleMaster/VehicleDetailsM";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

const PRIMARY_COLOR = "#a65e36";
const ACCENT_COLOR = "#f9f4ea";
const CARD_BG_COLOR = "#ffffff";
const GRADIENT_END_COLOR = "#DBC9A6";
const LABEL_ACCENT_COLOR = "#C8A275";
const EDIT_ACCENT_COLOR = "#3b82f6";
const DELETE_ACCENT_COLOR = "#bb2525";
const HEADER_RED = "#FF0000";

// DUMMY VEHICLE DATA 
const DUMMY_VEHICLE = [
    {
        id: 1,
        name: "Defender",
        company: "Landrover",
        registrationNumber: "MH12SP8790",
        pucExpiry: "01 Jan 2026",
        model: "Defender 110",
        profile: "https://freepngimg.com/thumb/land_rover/28552-3-land-rover-defender-transparent.png",
    },
    {
        id: 2,
        name: "Innova",
        company: "Toyota",
        registrationNumber: "MH16BH3199",
        pucExpiry: "30 Jan 2026",
        model: "Innova Crysta",
        profile: "https://www.pngmart.com/files/10/Toyota-Innova-PNG-Image.png",
    },
];

// ---------------- Vehicle Card Component ----------------
const VehicleCard = ({ vehicle, onView, onEdit, onDelete }) => (
    <View style={styles.card}>
        <LinearGradient
            colors={["#ffffff", GRADIENT_END_COLOR]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={StyleSheet.absoluteFill}
        />
        <View style={styles.cardContentTop}>
            {/* Using the standard Image component */}
            <Image source={{ uri: vehicle.profile }} style={styles.vehicleImage} /> 
            <View style={styles.cardDetailsStacked}>
                <Text style={[styles.cardVehicleName, { marginBottom: 5 }]}>{vehicle.name}</Text>
                
                {/* Company */}
                <View style={styles.detailItem}>
                    <Text style={styles.stackedLabel}>Company</Text>
                    <Text style={styles.stackedValue}>{vehicle.company}</Text>
                </View>
                
                {/* Registration */}
                <View style={styles.detailItem}>
                    <Text style={styles.stackedLabel}>Registration</Text>
                    <Text style={styles.stackedValue}>{vehicle.registrationNumber}</Text>
                </View>
                
                {/* PUC Expiry - Styled bold and green */}
                <View style={styles.detailItem}>
                    <Text style={styles.stackedLabel}>PUC Expiry</Text>
                    <Text style={styles.expiryValue}>
                        {vehicle.pucExpiry}
                    </Text>
                </View>
            </View>
        </View>

        <View style={styles.cardActionsRow}>
            <TouchableOpacity
                style={styles.actionButtonNew}
                onPress={() => onView(vehicle)}
            >
                <Feather name="eye" size={18} color={PRIMARY_COLOR} />
                <Text style={styles.actionTextNew}>View</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.actionButtonSmall, { borderColor: EDIT_ACCENT_COLOR }]}
                onPress={() => onEdit(vehicle)}
            >
                <Feather name="edit" size={16} color={EDIT_ACCENT_COLOR} />
                <Text style={[styles.actionTextSmall, { color: EDIT_ACCENT_COLOR }]}>
                    Edit
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.actionButtonSmall, { borderColor: DELETE_ACCENT_COLOR }]}
                onPress={() => onDelete(vehicle)}
            >
                <Feather name="trash-2" size={16} color={DELETE_ACCENT_COLOR} />
                <Text style={[styles.actionTextSmall, { color: DELETE_ACCENT_COLOR }]}>
                    Delete
                </Text>
            </TouchableOpacity>
        </View>
    </View>
);

// ---------------- Main Screen ----------------
export default function VehicleMasterScreen({ navigation }) {
    const [deleteVehicle, setDeleteVehicle] = useState(null);
    const [activeVehicle, setActiveVehicle] = useState(null); 
    const [addModalVisible, setAddModalVisible] = useState(false); 

    const isFormModalVisible = addModalVisible || activeVehicle !== null;
    const formMode = addModalVisible ? "add" : "edit";

    const handleDelete = (vehicle) => setDeleteVehicle(vehicle);
    const confirmDelete = () => {
        console.log("Deleting vehicle:", deleteVehicle);
        setDeleteVehicle(null);
    };
    const cancelDelete = () => setDeleteVehicle(null);

    const closeFormModal = () => {
        setAddModalVisible(false);
        setActiveVehicle(null);
    };
    
    const handleEdit = (vehicle) => {
        setAddModalVisible(false); 
        setActiveVehicle(vehicle);
    };

    const handleView = (vehicle) => setActiveVehicle(vehicle);

    const openAddVehicle = () => {
        setActiveVehicle(null); 
        setAddModalVisible(true);
    };

    const handleFormSubmit = (formData) => {
        console.log(`${formMode} submitted:`, formData);
        closeFormModal();
    };

    // FIX: Navigation goBack handler
    const handleGoBack = () => {
        navigation.goBack(); 
    };

    const numColumns = SCREEN_WIDTH > 500 ? 2 : 1;
    const cardContainerStyle =
        numColumns > 1 ? styles.responsiveGrid : styles.singleColumn;

    return (
        <SafeAreaView style={styles.safeAreaContainer}>
            <View style={styles.container}>
                {/* HEADER */}
                <View style={styles.headerRow}>
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={handleGoBack} // FIX: Replaced router.back()
                    >
                        <Feather name="arrow-left" size={20} color="#fff" />
                    </TouchableOpacity>

                    <View style={styles.headerTextContainer}>
                        <Text style={styles.masterTitle}>Vehicle Master</Text>
                        <Text style={styles.masterSubtitle}>
                            Manage all vehicle assets
                        </Text>
                    </View>
                </View>
                
                {/* SEARCH BAR */}
                <View style={styles.controls}>
                    <View style={styles.searchBarContainer}>
                        <Feather
                            name="search"
                            size={20}
                            color="#888"
                            style={{ marginLeft: 10 }}
                        />
                        <TextInput
                            style={styles.searchInput}
                            placeholder="Search"
                            placeholderTextColor="#888"
                        />
                    </View>
                </View>

                {/* VEHICLE CARDS */}
                <ScrollView contentContainerStyle={styles.cardGridContainer}>
                    <View style={cardContainerStyle}>
                        {DUMMY_VEHICLE.map((vehicle) => (
                            <VehicleCard
                                key={vehicle.id}
                                vehicle={vehicle}
                                onView={handleView}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                            />
                        ))}
                    </View>
                </ScrollView>

                {/* ADD NEW VEHICLE BUTTON (Fixed Bottom) */}
                <View style={styles.addButtonContainer}>
                    <TouchableOpacity style={styles.addButton} onPress={openAddVehicle}>
                        <LinearGradient
                            colors={["#e67e22", "#bb2525"]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={styles.addButtonGradient}
                        >
                            <Text style={styles.addButtonText}>+ Add New Vehicle</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </View>

                {/* MODALS */}
                <DeleteM
                    visible={deleteVehicle !== null}
                    onCancel={cancelDelete}
                    onDelete={confirmDelete}
                />

                {/* NOTE: If activeVehicle is set, it means we are either viewing or editing. 
                       If it's for viewing, we use VehicleDetailsM. If it's for editing/adding, 
                       we use AddVehicleM which handles both modes.
                */}
                {activeVehicle && !addModalVisible && (
                    <VehicleDetailsM 
                        visible={activeVehicle !== null && !addModalVisible}
                        onClose={closeFormModal} 
                        driver={activeVehicle} 
                    />
                )}

                {(isFormModalVisible || (activeVehicle && formMode === 'edit')) && (
                    <AddVehicleM
                        visible={isFormModalVisible || (activeVehicle && formMode === 'edit')}
                        onClose={closeFormModal}
                        onSubmit={handleFormSubmit}
                        mode={activeVehicle ? "edit" : "add"} // Determine mode correctly
                        vehicle={activeVehicle} 
                    />
                )}
            </View>
        </SafeAreaView>
    );
}

// ---------------- STYLES ----------------
const styles = StyleSheet.create({
    safeAreaContainer: { flex: 1, backgroundColor: ACCENT_COLOR },
    container: {
        flex: 1,
        backgroundColor: ACCENT_COLOR,
        paddingHorizontal: 20,
        position: "relative",
    },

    headerRow: { flexDirection: "row", alignItems: "center", marginBottom: 10, paddingVertical: 10 },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: PRIMARY_COLOR,
        justifyContent: "center",
        alignItems: "center",
        marginRight: 10,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 3,
        elevation: 4,
    },
    headerTextContainer: { flex: 1, alignItems: "center" },
    masterTitle: {
        fontSize: 24,
        fontWeight: "bold",
        color: HEADER_RED,
        textAlign: "center",
    },
    masterSubtitle: {
        fontSize: 14,
        color: "#666",
        textAlign: "center",
        marginTop: 2,
    },

    controls: { flexDirection: "row", alignItems: "center", marginBottom: 15 },
    searchBarContainer: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: CARD_BG_COLOR,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: "#ddd",
        height: 40,
    },
    searchInput: { flex: 1, color: PRIMARY_COLOR, paddingHorizontal: 10 },

    cardGridContainer: { paddingBottom: 80 },
    responsiveGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        gap: 20, // Added gap for spacing between columns in grid
    },
    singleColumn: { flexDirection: "column", gap: 10 }, // Vertical gap for single column

    card: {
        backgroundColor: CARD_BG_COLOR,
        borderRadius: 10,
        padding: 0,
        marginBottom: 0, // Removed redundant margin since gap is used
        borderWidth: 1,
        borderColor: GRADIENT_END_COLOR,
        width: SCREEN_WIDTH > 500 ? "48%" : "100%", // Responsive width logic
        minHeight: 160, 
        marginTop: 0, 
    },
    cardContentTop: {
        flexDirection: "row",
        alignItems: "center",
        padding: 15,
        zIndex: 1,
    },
    vehicleImage: { // Renamed from securityImage
        width: 90,
        height: 90,
        // Since vehicle images might be non-circular, removing borderRadius: 45 might be better, 
        // but keeping it for style consistency.
        borderRadius: 45, 
        marginRight: 15,
        borderWidth: 3,
        borderColor: "#fff",
        backgroundColor: "white",
        overflow: 'hidden', 
        resizeMode: 'contain', // Changed to contain to show the vehicle fully
    },
    cardDetailsStacked: { flex: 1 },
    cardVehicleName: { fontSize: 20, fontWeight: "bold", color: PRIMARY_COLOR },
    stackedLabel: {
        fontSize: 13,
        fontWeight: "600",
        color: LABEL_ACCENT_COLOR,
        lineHeight: 18,
    },
    stackedValue: { fontSize: 16, fontWeight: "500", color: "#333" },
    expiryValue: { fontSize: 16, fontWeight: "bold", color: 'green' },
    cardActionsRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        padding: 10,
        borderTopWidth: 1,
        borderColor: "#eee",
        backgroundColor: "rgba(255, 255, 255, 0.7)",
        borderBottomLeftRadius: 10, 
        borderBottomRightRadius: 10, 
    },
    actionButtonNew: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 10,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: PRIMARY_COLOR,
        backgroundColor: "white",
        marginHorizontal: 5,
    },
    actionTextNew: {
        fontSize: 14,
        fontWeight: "600",
        color: PRIMARY_COLOR,
        marginLeft: 5,
    },
    actionButtonSmall: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 6,
        borderRadius: 8,
        borderWidth: 1,
        backgroundColor: "white",
        marginHorizontal: 5,
    },
    actionTextSmall: { fontSize: 12, fontWeight: "600", marginLeft: 5 },

    addButtonContainer: {
        position: "absolute",
        bottom: 20,
        width: 200, 
        alignItems: "center",
        alignSelf: 'center', 
        left: '50%',
        transform: [{ translateX: -100 }], 
    },
    addButton: {
        borderRadius: 30,
        overflow: "hidden", 
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 5,
        width: '100%',
    },
    addButtonGradient: {
        paddingHorizontal: 20, 
        paddingVertical: 10, 
        borderRadius: 30,
        alignItems: "center",
    },
    addButtonText: {
        color: "#fff",
        fontSize: 14, 
        fontWeight: "600",
    },
});