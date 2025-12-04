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
    SafeAreaView, // Added SafeAreaView for better layout
} from "react-native";
// --- Community CLI Imports ---
import Feather from 'react-native-vector-icons/Feather'; // Standard React Native Vector Icons
import LinearGradient from 'react-native-linear-gradient'; // Standard React Native Linear Gradient

import AddNewDriverM from "../../modals/admin/driverMaster/AddNewDriverM";
import DriverDetailsM from "../../modals/admin/driverMaster/DriverDetailsM";
import EditDriverM from "../../modals/admin/driverMaster/EditDriverM";
import DeleteM from "../../modals/admin/driverMaster/DeleteM";
// ---

// FIX: Update imports to reflect standard RN project structure (if these files exist)
// NOTE: These modal components themselves must also be converted to use standard RN/navigation.


const { width: SCREEN_WIDTH } = Dimensions.get("window");

// --- Constants (Unchanged) ---
const PRIMARY_COLOR = "#a65e36";
const ACCENT_COLOR = "#f9f4ea";
const CARD_BG_COLOR = "#ffffff";
const GRADIENT_END_COLOR = "#DBC9A6";
const LABEL_ACCENT_COLOR = "#C8A275";
const EDIT_ACCENT_COLOR = "#3b82f6";
const DELETE_ACCENT_COLOR = "#bb2525";

const DUMMY_DRIVERS = [
    {
        id: 1,
        name: "Driver One",
        email: "driver1@ekms.com",
        mobile: "8767953996",
        gender: "Female",
        imageUrl:
            "https://media.istockphoto.com/id/1915382108/photo/smiling-friendly-confident-millennial-lady-manager-teacher-in-formal-wear-with.jpg",
    },
    {
        id: 2,
        name: "Driver Two",
        email: "driver2@dsms.com",
        mobile: "8767953955",
        gender: "Male",
        imageUrl:
            "https://static.vecteezy.com/system/resources/thumbnails/033/129/417/small/a-business-man-stands-against-white-background-with-his-arms-crossed-ai-generative-photo.jpg",
    },
];

// ------------------------------------
const DriverCard = ({ driver, onView, onEdit, onDelete }) => (
    <View style={styles.card}>
        {/* LinearGradient component uses the RN version */}
        <LinearGradient
            colors={["#ffffff", GRADIENT_END_COLOR]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={StyleSheet.absoluteFill}
        />

        <View style={styles.cardContentTop}>
            <Image source={{ uri: driver.imageUrl }} style={styles.driverImage} />
            <View style={styles.cardDetailsStacked}>
                <Text style={styles.driverName}>{driver.name}</Text>

                <View style={styles.detailItem}>
                    <Text style={styles.stackedLabel}>Email</Text>
                    <Text style={styles.stackedValue}>{driver.email}</Text>
                </View>

                <View style={styles.detailItem}>
                    <Text style={styles.stackedLabel}>Mobile</Text>
                    <Text style={styles.stackedValue}>{driver.mobile}</Text>
                </View>

                <View style={styles.detailItem}>
                    <Text style={styles.stackedLabel}>Gender</Text>
                    <Text style={styles.stackedValue}>{driver.gender}</Text>
                </View>
            </View>
        </View>

        <View style={styles.cardActionsRow}>
            <TouchableOpacity
                style={styles.actionButtonNew}
                onPress={() => onView(driver)}
            >
                <Feather name="eye" size={18} color={PRIMARY_COLOR} />
                <Text style={styles.actionTextNew}>View</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.actionButtonSmall, { borderColor: EDIT_ACCENT_COLOR }]}
                onPress={() => onEdit(driver)}
            >
                <Feather name="edit" size={16} color={EDIT_ACCENT_COLOR} />
                <Text style={[styles.actionTextSmall, { color: EDIT_ACCENT_COLOR }]}>
                    Edit
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.actionButtonSmall, { borderColor: DELETE_ACCENT_COLOR }]}
                onPress={() => onDelete(driver)}
            >
                <Feather name="trash-2" size={16} color={DELETE_ACCENT_COLOR} />
                <Text style={[styles.actionTextSmall, { color: DELETE_ACCENT_COLOR }]}>
                    Delete
                </Text>
            </TouchableOpacity>
        </View>
    </View>
);

// ------------------------------------
// Component is exported and receives 'navigation' prop
export default function DriverMasterScreen({ navigation }) {
    const [selectedDriver, setSelectedDriver] = useState(null);
    const [modalVisible, setModalVisible] = useState(false);

    const [editDriver, setEditDriver] = useState(null);
    const [editModalVisible, setEditModalVisible] = useState(false);

    const [deleteDriver, setDeleteDriver] = useState(null);
    const [DeleteMVisible, setDeleteMVisible] = useState(false);

    const [filterOpen, setFilterOpen] = useState(false);
    const [addModalVisible, setAddModalVisible] = useState(false);

    const handleViewDriver = (driver) => {
        setSelectedDriver(driver);
        setModalVisible(true);
    };

    const handleEditDriver = (driver) => {
        setEditDriver(driver);
        setEditModalVisible(true);
    };

    const handleDeleteDriver = (driver) => {
        setDeleteDriver(driver);
        setDeleteMVisible(true);
    };

    const handleGoBack = () => {
        // FIX: Replace router.back() with standard React Navigation method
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
                        onPress={handleGoBack} // FIX: Use new handler
                    >
                        <Feather name="arrow-left" size={20} color="#fff" />
                    </TouchableOpacity>


                    <View style={styles.headerTextContainer}>
                        <Text style={styles.masterTitle}>Driver Master</Text>
                        <Text style={styles.masterSubtitle}>
                            Manage all drivers in the system
                        </Text>
                    </View>

                    <TouchableOpacity style={styles.headerIconRight}>
                        <Feather name="users" size={24} color={PRIMARY_COLOR} />
                    </TouchableOpacity>
                </View>

                {/* SEARCH & FILTER */}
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
                            placeholder="Search "
                            placeholderTextColor="#888"
                        />
                    </View>

                    <TouchableOpacity
                        style={styles.filterButton}
                        onPress={() => setFilterOpen(!filterOpen)}
                    >
                        <Text style={styles.filterButtonText}>All Drivers</Text>
                        <Feather name="chevron-down" size={16} color={PRIMARY_COLOR} />
                    </TouchableOpacity>
                </View>

                {/* DROPDOWN */}
                {filterOpen && (
                    <View style={styles.dropdownOverlay}>
                        <View style={styles.dropdownBox}>
                            <TouchableOpacity style={styles.dropdownItem}>
                                <Text style={styles.dropdownText}>All Drivers</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.dropdownItem}>
                                <Text style={styles.dropdownText}>Approved</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.dropdownItem}>
                                <Text style={styles.dropdownText}>Pending Approvals</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                )}

                <Text style={styles.countText}>
                    Showing {DUMMY_DRIVERS.length} of {DUMMY_DRIVERS.length} drivers
                </Text>

                <ScrollView
                    style={styles.scrollViewFlex}
                    contentContainerStyle={styles.cardGridContainer}
                >
                    <View style={cardContainerStyle}>
                        {DUMMY_DRIVERS.map((driver) => (
                            <DriverCard
                                key={driver.id}
                                driver={driver}
                                onView={handleViewDriver}
                                onEdit={handleEditDriver}
                                onDelete={handleDeleteDriver}
                            />
                        ))}
                    </View>
                </ScrollView>

                {/* ADD DRIVER BUTTON */}
                <View style={styles.bottomFixedButtonContainer}>
                    <TouchableOpacity
                        style={styles.addButtonFixed}
                        onPress={() => setAddModalVisible(true)}
                    >
                        <Feather name="plus" size={20} color={CARD_BG_COLOR} />
                        <Text style={styles.addButtonText}>Add New Driver</Text>
                    </TouchableOpacity>
                </View>

                {/* MODALS */}
                {/* NOTE: These modal components themselves must be converted to RN/navigation compatible */}
                <AddNewDriverM
                    visible={addModalVisible}
                    onClose={() => setAddModalVisible(false)}
                    onSubmit={() => {
                        // Handle submit logic here
                        setAddModalVisible(false);
                    }}
                />

                {selectedDriver && (
                    <DriverDetailsM
                        visible={modalVisible}
                        driver={selectedDriver}
                        onClose={() => setModalVisible(false)}
                    />
                )}

                {editDriver && (
                    <EditDriverM
                        visible={editModalVisible}
                        driver={editDriver}
                        onClose={() => setEditModalVisible(false)}
                    />
                )}

                <DeleteM
                    visible={DeleteMVisible}
                    onCancel={() => setDeleteMVisible(false)}
                    onDelete={() => {
                        console.log("Deleting driver:", deleteDriver);
                        setDeleteMVisible(false);
                    }}
                />
            </View>
        </SafeAreaView>
    );
}

// ------------------------------------
const styles = StyleSheet.create({
    safeAreaContainer: { flex: 1, backgroundColor: ACCENT_COLOR }, // New style for SafeAreaView
    container: { flex: 1, backgroundColor: ACCENT_COLOR, paddingHorizontal: 20 },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 20,
        paddingTop: 10,
        height: 70,
    },
    headerTextContainer: { alignItems: "center", flex: 1 },
    masterTitle: { fontSize: 24, fontWeight: "bold", color: PRIMARY_COLOR },
    masterSubtitle: { fontSize: 14, color: "#666" },
    headerIconLeft: { position: "absolute", left: 0, paddingTop: 10, zIndex: 10 },
    headerIconRight: {
        position: "absolute",
        right: 0,
        paddingTop: 10,
        zIndex: 10,
    },
    controls: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 15,
        justifyContent: "space-between",
    },
    searchBarContainer: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: CARD_BG_COLOR,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: "#ddd",
        height: 40,
        marginRight: 10,
    },
    searchInput: { flex: 1, color: PRIMARY_COLOR, paddingHorizontal: 10 },
    filterButton: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 15,
        paddingVertical: 10,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: PRIMARY_COLOR,
        backgroundColor: CARD_BG_COLOR,
    },
    filterButtonText: { color: PRIMARY_COLOR, fontWeight: "600", marginRight: 5 },
    countText: { color: "#666", marginBottom: 15 },
    scrollViewFlex: { flex: 1 },
    cardGridContainer: { paddingBottom: 10 },
    responsiveGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
    },
    singleColumn: { flexDirection: "column" },
    bottomFixedButtonContainer: {
        paddingVertical: 15,
        backgroundColor: ACCENT_COLOR,
        borderTopWidth: 1,
        borderColor: "#ddd",
        marginHorizontal: -20,
        paddingHorizontal: 20,
        elevation: 5,
    },
    addButtonFixed: {
        flexDirection: "row",
        alignSelf: "center",
        alignItems: "center",
        backgroundColor: PRIMARY_COLOR,
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 8,
    },
    addButtonText: { color: CARD_BG_COLOR, fontWeight: "600", marginLeft: 5 },
    card: {
        backgroundColor: CARD_BG_COLOR,
        borderRadius: 10,
        padding: 0,
        shadowColor: "#000",
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 8,
        overflow: "hidden",
        width: SCREEN_WIDTH > 500 ? "48%" : "100%",
        marginBottom: 20,
        borderWidth: 1,
        borderColor: GRADIENT_END_COLOR,
    },
    cardContentTop: {
        flexDirection: "row",
        alignItems: "center",
        padding: 15,
        zIndex: 1,
    },
    driverImage: {
        width: 90,
        height: 90,
        borderRadius: 45,
        marginRight: 15,
        borderWidth: 3,
        borderColor: "#fff",
        backgroundColor: "white",
    },
    cardDetailsStacked: { flex: 1 },
    driverName: { fontSize: 20, fontWeight: "bold", color: PRIMARY_COLOR },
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
    dropdownOverlay: {
        position: "absolute",
        top: 145,
        right: 20,
        zIndex: 999,
        elevation: 999,
    },
    dropdownBox: {
        backgroundColor: CARD_BG_COLOR,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: PRIMARY_COLOR,
        width: 160,
        elevation: 8,
        shadowColor: "#000",
        shadowOpacity: 0.2,
        shadowRadius: 6,
    },
    dropdownItem: {
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderBottomWidth: 1,
        borderColor: "#eee",
    },
    dropdownText: { fontSize: 14, color: PRIMARY_COLOR, fontWeight: "600" },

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
    }

});