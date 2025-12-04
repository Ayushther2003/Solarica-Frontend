import React from "react";
import {
    Modal,
    View,
    Text,
    StyleSheet,
    Pressable,
    ScrollView,
    Image,
    // --- Community CLI Import ---
    TouchableOpacity, // Use TouchableOpacity for buttons if Pressable causes issues
} from "react-native";
import LinearGradient from "react-native-linear-gradient"; // Standard React Native Linear Gradient

export default function DriverDetailsM({ visible, onClose, driver }) {
    // Dummy data structure check (if driver prop is missing data, use placeholders)
    const displayDriver = driver || {
        role: "N/A",
        fullName: "No Data",
        gender: "N/A",
        aadhaar: "N/A",
        licenseExpiry: "N/A",
        dob: "N/A",
        email: "N/A",
        phone: "N/A",
        address: "N/A",
        profilePhotoUri: "",
    };

    return (
        <Modal transparent animationType="fade" visible={visible}>
            <View style={styles.overlay}>
                <View style={styles.modalBox}>
                    {/* Header */}
                    <View style={styles.headerRow}>
                        <Text style={styles.title}>Driver Details</Text>
                        <Pressable onPress={onClose}>
                            <Text style={styles.closeIcon}>✕</Text>
                        </Pressable>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false}>
                        {/* Status Box */}
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Account Status</Text>
                            {/* Assuming the status is always Approved for demo purposes */}
                            <Text style={styles.approved}>✔ Approved</Text>
                        </View>

                        {/* Personal Information */}
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Personal Information</Text>
                            <View style={styles.row}>
                                <View style={styles.col}>
                                    <Text style={styles.label}>Role</Text>
                                    <Text style={styles.value}>{displayDriver.role}</Text>
                                </View>
                                <View style={styles.col}>
                                    <Text style={styles.label}>Full Name</Text>
                                    <Text style={styles.value}>{displayDriver.fullName}</Text>
                                </View>
                            </View>

                            <View style={styles.row}>
                                <View style={styles.col}>
                                    <Text style={styles.label}>Gender</Text>
                                    <Text style={styles.value}>{displayDriver.gender}</Text>
                                </View>
                                <View style={styles.col}>
                                    <Text style={styles.label}>Aadhaar Number</Text>
                                    <Text style={styles.value}>{displayDriver.aadhaar}</Text>
                                </View>
                            </View>

                            <View style={styles.row}>
                                <View style={styles.col}>
                                    <Text style={styles.label}>License Expiry Date</Text>
                                    <Text style={styles.value}>{displayDriver.licenseExpiry}</Text>
                                </View>
                                <View style={styles.col}>
                                    <Text style={styles.label}>Date of Birth</Text>
                                    <Text style={styles.value}>{displayDriver.dob}</Text>
                                </View>
                            </View>
                        </View>

                        {/* Contact Information */}
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Contact Information</Text>
                            <View style={styles.row}>
                                <View style={styles.col}>
                                    <Text style={styles.label}>Email</Text>
                                    <Text style={styles.value}>{displayDriver.email}</Text>
                                </View>
                                <View style={styles.col}>
                                    <Text style={styles.label}>Contact No.</Text>
                                    <Text style={styles.value}>{displayDriver.phone}</Text>
                                </View>
                            </View>
                            <View style={styles.colFull}>
                                <Text style={styles.label}>Address</Text>
                                <Text style={styles.value}>{displayDriver.address}</Text>
                            </View>
                        </View>

                        {/* Documents Section */}
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Documents</Text>
                            <View style={styles.documentsRow}>
                                {/* Profile Photo */}
                                <View style={styles.documentItem}>
                                    <Text style={styles.documentLabel}>Profile Photo</Text>
                                    <Image
                                        source={{
                                            uri:
                                                displayDriver.profilePhotoUri ||
                                                "https://via.placeholder.com/150/f0f0f0?text=Profile+Pic",
                                        }}
                                        style={styles.documentImage}
                                    />
                                </View>

                                {/* Aadhaar Card */}
                                <View style={styles.documentItem}>
                                    <Text style={styles.documentLabel}>Aadhaar Card</Text>
                                    <View
                                        style={[styles.documentImage, styles.placeholderAadhaar]}
                                    >
                                        <Text style={styles.placeholderText}>aadhaarCard</Text>
                                    </View>
                                </View>

                                {/* License Photo */}
                                <View style={styles.documentItem}>
                                    <Text style={styles.documentLabel}>License Photo</Text>
                                    <View
                                        style={[styles.documentImage, styles.placeholderLicense]}
                                    >
                                        <Text style={styles.placeholderText}>license</Text>
                                    </View>
                                </View>
                            </View>
                        </View>
                    </ScrollView>

                    {/* Gradient Close Button */}
                    <Pressable
                        onPress={onClose}
                        style={{ borderRadius: 10, overflow: "hidden", marginTop: 8 }}
                    >
                        {/* FIX: Using react-native-linear-gradient component */}
                        <LinearGradient
                            colors={["#FFA500", "#FF6347", "#FF0000"]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={styles.closeBtnGradient}
                        >
                            <Text style={styles.closeBtnText}>Close</Text>
                        </LinearGradient>
                    </Pressable>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.25)",
        justifyContent: "center",
        alignItems: "center",
    },
    modalBox: {
        width: "88%",
        maxHeight: "85%",
        backgroundColor: "#fff",
        borderRadius: 16,
        borderWidth: 2,
        borderColor: "#c44f4f",
        padding: 20,
    },
    headerRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 10,
    },
    title: {
        fontSize: 22,
        fontWeight: "600",
        color: "#b03030",
    },
    closeIcon: {
        fontSize: 22,
        color: "#b03030",
    },
    section: {
        marginBottom: 18,
        backgroundColor: "#faf3ea",
        padding: 12,
        borderRadius: 10,
    },
    sectionTitle: {
        fontSize: 17,
        fontWeight: "600",
        color: "#a14a4a",
        marginBottom: 10,
    },
    approved: {
        color: "green",
        fontSize: 16,
        fontWeight: "600",
    },
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 10,
    },
    col: {
        width: "48%",
    },
    colFull: {
        width: "100%",
        marginTop: 10,
    },
    label: {
        fontSize: 13,
        color: "#555",
    },
    value: {
        fontSize: 15,
        fontWeight: "600",
        color: "#000",
        marginTop: 2,
    },
    closeBtnGradient: {
        paddingVertical: 12,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
    },
    closeBtnText: {
        textAlign: "center",
        fontSize: 17,
        color: "#fff",
        fontWeight: "600",
    },

    // Documents Section
    documentsRow: {
        flexDirection: "row",
        justifyContent: "space-around",
        marginTop: 10,
    },
    documentItem: {
        alignItems: "center",
        width: "30%",
    },
    documentLabel: {
        fontSize: 13,
        color: "#555",
        marginBottom: 5,
        textAlign: "center",
    },
    documentImage: {
        width: "100%",
        aspectRatio: 1,
        borderRadius: 8,
        backgroundColor: "#fff",
        borderWidth: 1,
        borderColor: "#ddd",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
        resizeMode: 'cover', // Added resizeMode for proper image display
    },
    placeholderAadhaar: {
        backgroundColor: "#fbe2ec",
    },
    placeholderLicense: {
        backgroundColor: "#fff",
    },
    placeholderText: {
        fontSize: 14,
        fontWeight: "700",
        color: "#a14a4a",
    },
});