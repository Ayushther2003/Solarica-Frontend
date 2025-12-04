// @ts-nocheck - Retaining since the original code had it, though typically removed in RN CLI projects.
import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    TextInput,
    Image,
    Dimensions,
    SafeAreaView, // Added SafeAreaView for better layout
} from "react-native";
// --- Community CLI Imports ---
import Feather from 'react-native-vector-icons/Feather'; // Standard React Native Vector Icons
import LinearGradient from 'react-native-linear-gradient'; // Standard React Native Linear Gradient
import DeleteM from "../../modals/admin/securityMaster/DeleteM";
import EditSecurityM from "../../modals/admin/securityMaster/EditSecurityM";
import SecurityDetailsM from "../../modals/admin/securityMaster/SecurityDetailsM";
import AddNewSecurityM from "../../modals/admin/securityMaster/AddNewSecurityM";
// ---

// FIX: Update imports to reflect standard RN project structure and remove dependency on Expo router


const { width: SCREEN_WIDTH } = Dimensions.get("window");

const PRIMARY_COLOR = "#a65e36";
const ACCENT_COLOR = "#f9f4ea";
const CARD_BG_COLOR = "#ffffff";
const GRADIENT_END_COLOR = "#DBC9A6";
const LABEL_ACCENT_COLOR = "#C8A275";
const EDIT_ACCENT_COLOR = "#3b82f6";
const DELETE_ACCENT_COLOR = "#bb2525";
const HEADER_RED = "#FF0000";

const DUMMY_SECURITY = [
    {
        id: 1,
        name: "Security One",
        email: "security1@ekms.com",
        mobile: "8767953996",
        gender: "Female",
        profile:
            "https://media.istockphoto.com/id/1915382108/photo/smiling-friendly-confident-millennial-lady-manager-teacher-in-formal-wear-with.jpg",
        aadhaarPhoto: "https://via.placeholder.com/100",
        licensePhoto: "https://via.placeholder.com/100",
        fullName: "Security One",
        dob: "1990-01-01",
        expiry: "2025-01-01",
        aadhaar: "1234-5678-9012",
        role: "Guard",
        phone: "8767953996",
        address: "123 Main St, City, Country",
        profilePhotoUri:
            "https://media.istockphoto.com/id/1915382108/photo/smiling-friendly-confident-millennial-lady-manager-teacher-in-formal-wear-with.jpg",
        licenseExpiry: "2025-01-01",
    },
    {
        id: 2,
        name: "Security Two",
        email: "security2@dsms.com",
        mobile: "8767953955",
        gender: "Male",
        profile:
            "https://static.vecteezy.com/system/resources/thumbnails/033/129/417/small/a-business-man-stands-against-white-background-with-his-arms-crossed-ai-generative-photo.jpg",
        aadhaarPhoto: "https://via.placeholder.com/100",
        licensePhoto: "https://via.placeholder.com/100",
        fullName: "Security Two",
        dob: "1992-02-02",
        expiry: "2026-02-02",
        aadhaar: "9876-5432-1098",
        role: "Supervisor",
        phone: "8767953955",
        address: "456 Main St, City, Country",
        profilePhotoUri:
            "https://static.vecteezy.com/system/resources/thumbnails/033/129/417/small/a-business-man-stands-against-white-background-with-his-arms-crossed-ai-generative-photo.jpg",
        licenseExpiry: "2026-02-02",
    },
];

// ---------------- Security Card Component ----------------
const SecurityCard = ({ security, onView, onEdit, onDelete }) => (
    <View style={styles.card}>
        <LinearGradient
            colors={["#ffffff", GRADIENT_END_COLOR]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={StyleSheet.absoluteFill}
        />
        <View style={styles.cardContentTop}>
            <Image source={{ uri: security.profile }} style={styles.securityImage} />
            <View style={styles.cardDetailsStacked}>
                <Text style={styles.securityName}>{security.name}</Text>
                <View style={styles.detailItem}>
                    <Text style={styles.stackedLabel}>Email</Text>
                    <Text style={styles.stackedValue}>{security.email}</Text>
                </View>
                <View style={styles.detailItem}>
                    <Text style={styles.stackedLabel}>Mobile</Text>
                    <Text style={styles.stackedValue}>{security.mobile}</Text>
                </View>
                <View style={styles.detailItem}>
                    <Text style={styles.stackedLabel}>Gender</Text>
                    <Text style={styles.stackedValue}>{security.gender}</Text>
                </View>
            </View>
        </View>

        <View style={styles.cardActionsRow}>
            <TouchableOpacity
                style={styles.actionButtonNew}
                onPress={() => onView(security)}
            >
                <Feather name="eye" size={18} color={PRIMARY_COLOR} />
                <Text style={styles.actionTextNew}>View</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.actionButtonSmall, { borderColor: EDIT_ACCENT_COLOR }]}
                onPress={() => onEdit(security)}
            >
                <Feather name="edit" size={16} color={EDIT_ACCENT_COLOR} />
                <Text style={[styles.actionTextSmall, { color: EDIT_ACCENT_COLOR }]}>
                    Edit
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.actionButtonSmall, { borderColor: DELETE_ACCENT_COLOR }]}
                onPress={() => onDelete(security)}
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
export default function SecurityMasterScreen({ navigation }) {
    const [weaponsOpen, setWeaponsOpen] = useState(false);
    const [statusOpen, setStatusOpen] = useState(false);
    const [deleteSecurity, setDeleteSecurity] = useState(null);
    const [editSecurity, setEditSecurity] = useState(null);
    const [viewSecurity, setViewSecurity] = useState(null);
    const [addSecurityVisible, setAddSecurityVisible] = useState(false);

    const toggleWeapons = () => {
        setWeaponsOpen(!weaponsOpen);
        if (statusOpen) setStatusOpen(false);
    };
    const toggleStatus = () => {
        setStatusOpen(!statusOpen);
        if (weaponsOpen) setWeaponsOpen(false);
    };

    const handleDelete = (security) => setDeleteSecurity(security);
    const confirmDelete = () => {
        console.log("Deleted:", deleteSecurity);
        setDeleteSecurity(null);
    };
    const cancelDelete = () => setDeleteSecurity(null);

    const handleEdit = (security) => setEditSecurity(security);
    const closeEdit = () => setEditSecurity(null);
    const updateDriver = (updatedData) => {
        console.log("Updated:", updatedData);
        setEditSecurity(null);
    };

    const handleView = (security) => setViewSecurity(security);
    const closeView = () => setViewSecurity(null);

    const openAddSecurity = () => setAddSecurityVisible(true);
    const closeAddSecurity = () => setAddSecurityVisible(false);
    const submitNewSecurity = () => {
        console.log("New Security Added!");
        setAddSecurityVisible(false);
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
                        <Text style={styles.masterTitle}>Security Master</Text>
                        <Text style={styles.masterSubtitle}>
                            Manage all security personnel
                        </Text>
                    </View>
                </View>

                {/* FILTER BUTTON ROW */}
                <View style={styles.filterRow}>
                    <TouchableOpacity style={styles.filterBox} onPress={toggleWeapons}>
                        <Feather name="shield" size={20} color={PRIMARY_COLOR} />
                        <Text style={styles.filterBoxText}>All Weapons</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.filterBox} onPress={toggleStatus}>
                        <Feather name="info" size={20} color={PRIMARY_COLOR} />
                        <Text style={styles.filterBoxText}>All Status</Text>
                    </TouchableOpacity>
                </View>

                {/* DRAWER OVERLAYS */}
                {weaponsOpen && (
                    <View style={[styles.drawer, { top: 110, left: 20, width: "43%" }]}>
                        <TouchableOpacity style={styles.drawerItem}>
                            <Text style={styles.drawerText}>All Weapons</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.drawerItem}>
                            <Text style={styles.drawerText}>With Weapons</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.drawerItem}>
                            <Text style={styles.drawerText}>Without Weapons</Text>
                        </TouchableOpacity>
                    </View>
                )}

                {statusOpen && (
                    <View style={[styles.drawer, { top: 110, right: 20, width: "43%" }]}>
                        <TouchableOpacity style={styles.drawerItem}>
                            <Text style={styles.drawerText}>All Status</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.drawerItem}>
                            <Text style={styles.drawerText}>Approved</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.drawerItem}>
                            <Text style={styles.drawerText}>Pending</Text>
                        </TouchableOpacity>
                    </View>
                )}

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

                {/* SECURITY CARDS */}
                <ScrollView contentContainerStyle={styles.cardGridContainer}>
                    <View style={cardContainerStyle}>
                        {DUMMY_SECURITY.map((security) => (
                            <SecurityCard 
                                key={security.id}
                                security={security}
                                onView={handleView}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                            />
                        ))}
                    </View>
                </ScrollView>

                {/* ADD NEW SECURITY BUTTON */}
                <View style={styles.addButtonContainer}>
                    <TouchableOpacity style={styles.addButton} onPress={openAddSecurity}>
                        <LinearGradient
                            colors={["#e67e22", "#bb2525"]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={styles.addButtonGradient}
                        >
                            <Text style={styles.addButtonText}>+ Add New Security</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </View>

                {/* DELETE MODAL */}
                <DeleteM
                    visible={deleteSecurity !== null}
                    onCancel={cancelDelete}
                    onDelete={confirmDelete}
                />

                {/* EDIT MODAL */}
                {editSecurity && (
                    <EditSecurityM
                        visible={editSecurity !== null}
                        onClose={closeEdit}
                        driverData={editSecurity}
                        onUpdate={updateDriver}
                    />
                )}

                {/* VIEW MODAL */}
                {viewSecurity && (
                    <SecurityDetailsM
                        visible={viewSecurity !== null}
                        onClose={closeView}
                        driver={viewSecurity}
                    />
                )}

                {/* ADD NEW SECURITY MODAL */}
                <AddNewSecurityM
                    visible={addSecurityVisible}
                    onClose={closeAddSecurity}
                    onSubmit={submitNewSecurity}
                    title="Add New Security"
                />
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

    filterRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 10,
    },
    filterBox: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: CARD_BG_COLOR,
        paddingHorizontal: 15,
        paddingVertical: 10,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: PRIMARY_COLOR,
        flex: 0.48,
    },
    filterBoxText: { color: PRIMARY_COLOR, fontWeight: "600", marginLeft: 8 },

    drawer: {
        position: "absolute",
        backgroundColor: CARD_BG_COLOR,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: PRIMARY_COLOR,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
        zIndex: 1000,
        paddingVertical: 5,
    },
    drawerItem: {
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderBottomWidth: 1,
        borderColor: "#eee",
    },
    drawerText: { color: PRIMARY_COLOR, fontWeight: "500" },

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
    },
    singleColumn: { flexDirection: "column" },

    card: {
        backgroundColor: CARD_BG_COLOR,
        borderRadius: 10,
        padding: 0,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: GRADIENT_END_COLOR,
        // Added standard styling for flex wrap in responsive grid
        width: SCREEN_WIDTH > 500 ? "48%" : "100%", 
    },
    cardContentTop: {
        flexDirection: "row",
        alignItems: "center",
        padding: 15,
        zIndex: 1,
    },
    securityImage: {
        width: 90,
        height: 90,
        borderRadius: 45,
        marginRight: 15,
        borderWidth: 3,
        borderColor: "#fff",
        backgroundColor: "white",
    },
    cardDetailsStacked: { flex: 1 },
    securityName: { fontSize: 20, fontWeight: "bold", color: PRIMARY_COLOR },
    stackedLabel: {
        fontSize: 13,
        fontWeight: "600",
        color: LABEL_ACCENT_COLOR,
        lineHeight: 18,
    },
    stackedValue: { fontSize: 16, fontWeight: "500", color: "#333" },
    cardActionsRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        padding: 10,
        borderTopWidth: 1,
        borderColor: "#eee",
        backgroundColor: "rgba(255, 255, 255, 0.7)",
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
        width: "100%",
        alignItems: "center",
        // Padding adjustment to counter horizontal padding of the main container
        left: 0,
        paddingHorizontal: 20, 
    },
    addButton: {
        borderRadius: 30,
        overflow: "hidden", 
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 5,
    },
    addButtonGradient: {
        paddingHorizontal: 30,
        paddingVertical: 12,
        borderRadius: 30,
        alignItems: "center",
    },
    addButtonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },
});