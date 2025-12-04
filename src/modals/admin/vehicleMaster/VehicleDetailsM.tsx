import React from "react";
import {
    Image,
    Modal,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
// --- RN CLI Community Import ---
import LinearGradient from 'react-native-linear-gradient'; // Replaced expo-linear-gradient
// ---

// NOTE: The prop 'driver' is used for compatibility but contains vehicle data.
export default function VehicleDetailsM({ visible, onClose, driver: vehicleData }) {

    // Ensure vehicleData has necessary properties for rendering
    const vehicle = vehicleData || {
        company: 'N/A',
        model: 'N/A',
        registrationNumber: 'N/A',
        fastTagExpiry: 'DD/MM/YYYY',
        pucExpiry: 'DD/MM/YYYY',
        insuranceExpiry: 'DD/MM/YYYY',
    };

    return (
        <Modal transparent animationType="fade" visible={visible}>
            <View style={styles.overlay}>
                <View style={styles.modalBox}>
                    {/* Header */}
                    <View style={styles.headerRow}>
                        <Text style={styles.title}>Vehicle Details</Text>
                        <Pressable onPress={onClose}>
                            <Text style={styles.closeIcon}>✕</Text>
                        </Pressable>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false}>

                        {/* Basic Information */}
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Basic Information</Text>

                            <View style={styles.row}>
                                {/* Company */}
                                <View style={styles.col}>
                                    <Text style={styles.label}>Company</Text>
                                    <Text style={styles.value}>{vehicle.company}</Text>
                                </View>

                                {/* Model */}
                                <View style={styles.col}>
                                    <Text style={styles.label}>Model</Text>
                                    <Text style={styles.value}>{vehicle.model}</Text>
                                </View>
                            </View>

                            <View style={styles.row}>
                                {/* Registration Number */}
                                <View style={styles.col}>
                                    <Text style={styles.label}>Registration Number</Text>
                                    <Text style={styles.value}>{vehicle.registrationNumber}</Text>
                                </View>
                                <View style={styles.col}>
                                    {/* Empty column for spacing/future use */}
                                </View>
                            </View>
                        </View>

                        {/* Expiry Dates */}
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Expiry Dates</Text>

                            <View style={styles.row}>
                                {/* FastTag Expiry */}
                                <View style={styles.col}>
                                    <Text style={styles.label}>FastTag Expiry</Text>
                                    <Text style={styles.value}>{vehicle.fastTagExpiry}</Text>
                                </View>

                                {/* PUC Expiry */}
                                <View style={styles.col}>
                                    <Text style={styles.label}>PUC Expiry</Text>
                                    <Text style={styles.value}>{vehicle.pucExpiry}</Text>
                                </View>
                            </View>

                            <View style={styles.row}>
                                {/* Insurance Expiry */}
                                <View style={styles.col}>
                                    <Text style={styles.label}>Insurance Expiry</Text>
                                    <Text style={styles.value}>{vehicle.insuranceExpiry}</Text>
                                </View>

                                <View style={styles.col}>
                                    {/* Empty column */}
                                </View>
                            </View>
                        </View>

                        {/* Document Section Placeholder (Removed content for brevity) */}
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Documents</Text>
                            <View style={styles.documentsRow}>
                                <Text style={styles.placeholderText}>Document view area</Text>
                            </View>
                        </View>
                        
                        {/* Service History Placeholder */}
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Service History</Text>
                            <Text style={styles.value}>Last Service: N/A</Text>
                            <Text style={styles.value}>Upcoming: N/A</Text>
                        </View>

                    </ScrollView>

                    {/* Gradient Close Button */}
                    <Pressable
                        onPress={onClose}
                        style={{ borderRadius: 10, overflow: "hidden", marginTop: 8 }}
                    >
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
        paddingRight: 5,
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