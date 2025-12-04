// @ts-nocheck
import React, { useState, useEffect } from "react";
import {
    Modal,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Platform,
    Alert, // Added for date picker mock
} from "react-native";
// --- RN CLI Community Imports ---
import Ionicons from 'react-native-vector-icons/Ionicons'; // Replaced @expo/vector-icons
import LinearGradient from 'react-native-linear-gradient'; // Replaced expo-linear-gradient
// import * as ImagePicker from "react-native-image-picker"; // Use this if implementing actual file picker
// ---

// --- Helper Component for Document Upload (Mobile View) ---
const FileUploadSection = ({ label, currentFile, onPress }) => (
    <>
        <Text style={styles.label}>{label}</Text>
        <TouchableOpacity
            style={styles.fileBtn}
            onPress={onPress}
        >
            <Text style={styles.fileText}>
                {currentFile ? "Change File" : "Choose File"}
            </Text>
        </TouchableOpacity>
        {currentFile && (
            <Text style={styles.currentFileText}>Current file: {currentFile.substring(currentFile.length - 15)}</Text>
        )}
    </>
);

// --- Main Modal Component ---
export default function AddVehicleM({ visible, onClose, onSubmit, mode, vehicle }) {

    const initialFormState = {
        company: "",
        model: "",
        registrationNumber: "",
        fastTagExpiry: "",
        pucExpiry: "",
        insuranceExpiry: "",
        // Document URIs/Names 
        fastTagPhoto: null,
        pucPhoto: null,
        insuranceDocument: null,
        serviceDocument: null,
        rcBook: null,
        vehiclePhoto: null,
    };
    const [form, setForm] = useState(initialFormState);
    const [serviceDateInput, setServiceDateInput] = useState("DD/MM/YYYY");
    const [serviceDatesList, setServiceDatesList] = useState([]);

    // --- LOAD DATA (ADD/EDIT Logic) ---
    useEffect(() => {
        if (mode === "edit" && vehicle) {
            setForm({
                company: vehicle.company || "",
                model: vehicle.model || "",
                registrationNumber: vehicle.registrationNumber || "",
                fastTagExpiry: vehicle.fastTagExpiry || "",
                pucExpiry: vehicle.pucExpiry || "",
                insuranceExpiry: vehicle.insuranceExpiry || "",
                fastTagPhoto: vehicle.fastTagPhoto || null,
                pucPhoto: vehicle.pucPhoto || null,
                insuranceDocument: vehicle.insuranceDocument || null,
                serviceDocument: vehicle.serviceDocument || null,
                rcBook: vehicle.rcBook || null,
                vehiclePhoto: vehicle.vehiclePhoto || null,
            });
            setServiceDatesList(vehicle.serviceDatesList || []);
        } else {
            // ADD mode: Reset to initial empty state
            setForm(initialFormState);
            setServiceDatesList([]);
        }
    }, [mode, vehicle]);

    const handleChange = (key, value) => {
        setForm({ ...form, [key]: value });
    };

    const handleAddServiceDate = () => {
        const newDate = serviceDateInput;
        if (newDate && newDate !== "DD/MM/YYYY" && newDate.match(/^\d{2}\/\d{2}\/\d{4}$/)) { // Basic date format validation
            setServiceDatesList([...serviceDatesList, newDate]);
            setServiceDateInput("DD/MM/YYYY");
        } else {
             Alert.alert("Invalid Date", "Please enter a valid date in DD/MM/YYYY format.");
        }
    };

    // Placeholder for actual date picker logic
    const handleDateInputPress = (fieldKey) => {
        Alert.alert(
            "Date Picker Mock", 
            `You would open a date picker for ${fieldKey} here.`,
            [
                {text: "Cancel", style: "cancel"},
                {text: "Set Mock Date", onPress: () => handleChange(fieldKey, new Date().toLocaleDateString('en-GB'))}
            ]
        );
    };

    const handleFilePick = (fieldKey) => {
        Alert.alert(`Opening file picker for ${fieldKey}`);
        const mockUri = `file://mock/path/${fieldKey}_${Date.now()}.jpg`;
        setForm({...form, [fieldKey]: mockUri});
    };

    const handleSubmit = () => {
        onSubmit({ ...form, serviceDatesList });
    };

    const modalTitle = mode === "edit" ? "Edit Vehicle" : "Add Vehicle";
    const submitButtonText = mode === "edit" ? "Save Changes" : "Add Vehicle";

    return (
        <Modal visible={visible} transparent animationType="fade">
            <View style={styles.overlay}>
                <View style={styles.modalBox}>

                    {/* Header */}
                    <View style={styles.headerRow}>
                        <Text style={styles.title}>{modalTitle}</Text>

                        <TouchableOpacity onPress={onClose}>
                            <Ionicons name="close" size={24} color="#b00000" />
                        </TouchableOpacity>
                    </View>
                    <Text style={styles.requiredText}>All fields are required. Please fill in all information.</Text>


                    <ScrollView showsVerticalScrollIndicator={false}>

                        {/* TEXT INPUTS (Single Column Stack) */}

                        <TextInput
                            placeholder="Company"
                            style={styles.input}
                            value={form.company}
                            onChangeText={(t) => handleChange("company", t)}
                        />
                        <TextInput
                            placeholder="Model"
                            style={styles.input}
                            value={form.model}
                            onChangeText={(t) => handleChange("model", t)}
                        />
                        <TextInput
                            placeholder="Registration Number"
                            style={styles.input}
                            value={form.registrationNumber}
                            onChangeText={(t) => handleChange("registrationNumber", t)}
                        />

                        {/* Date Fields - Using input style for touchable/visual consistency */}
                        <TouchableOpacity 
                            style={styles.dateInputContainer} 
                            onPress={() => handleDateInputPress('fastTagExpiry')}
                        >
                            <TextInput
                                style={styles.dateInputText}
                                placeholder="FastTag Expiry Date (DD/MM/YYYY)"
                                value={form.fastTagExpiry}
                                editable={false} // Disable direct text input
                            />
                            <Ionicons name="calendar-outline" size={20} color="#777" />
                        </TouchableOpacity>

                        <TouchableOpacity 
                            style={styles.dateInputContainer}
                            onPress={() => handleDateInputPress('pucExpiry')}
                        >
                            <TextInput
                                style={styles.dateInputText}
                                placeholder="PUC Expiry Date (DD/MM/YYYY)"
                                value={form.pucExpiry}
                                editable={false}
                            />
                            <Ionicons name="calendar-outline" size={20} color="#777" />
                        </TouchableOpacity>

                        <TouchableOpacity 
                            style={styles.dateInputContainer}
                            onPress={() => handleDateInputPress('insuranceExpiry')}
                        >
                            <TextInput
                                style={styles.dateInputText}
                                placeholder="Insurance Expiry Date (DD/MM/YYYY)"
                                value={form.insuranceExpiry}
                                editable={false}
                            />
                            <Ionicons name="calendar-outline" size={20} color="#777" />
                        </TouchableOpacity>

                        {/* Service Dates Logic */}
                        <Text style={styles.label}>Service Dates</Text>
                        <View style={[styles.buttonRow, { marginBottom: 10 }]}>
                            <TextInput
                                placeholder="DD/MM/YYYY"
                                style={[styles.input, { flex: 0.7, marginBottom: 0, paddingVertical: 12 }]}
                                value={serviceDateInput}
                                onChangeText={setServiceDateInput}
                            />
                            <TouchableOpacity style={styles.serviceAddBtn} onPress={handleAddServiceDate}>
                                <Text style={styles.serviceAddText}>+ Add</Text>
                            </TouchableOpacity>
                        </View>
                        {/* Display list of added service dates */}
                        <View style={styles.dateTagContainer}>
                            {serviceDatesList.map((date, index) => (
                                <View key={index} style={styles.dateTag}>
                                    <Text style={styles.dateTagText}>{date}</Text>
                                    <TouchableOpacity onPress={() => setServiceDatesList(serviceDatesList.filter((_, i) => i !== index))}>
                                        <Ionicons name="close-circle-outline" size={16} color="#b00000" style={{ marginLeft: 4 }} />
                                    </TouchableOpacity>
                                </View>
                            ))}
                        </View>


                        {/* FILE UPLOADS */}

                        <FileUploadSection label="FastTag Photo" currentFile={form.fastTagPhoto} onPress={() => handleFilePick('fastTagPhoto')} />
                        <FileUploadSection label="PUC Photo" currentFile={form.pucPhoto} onPress={() => handleFilePick('pucPhoto')} />
                        <FileUploadSection label="Insurance Document" currentFile={form.insuranceDocument} onPress={() => handleFilePick('insuranceDocument')} />
                        <FileUploadSection label="Service Document" currentFile={form.serviceDocument} onPress={() => handleFilePick('serviceDocument')} />
                        <FileUploadSection label="RC Book" currentFile={form.rcBook} onPress={() => handleFilePick('rcBook')} />
                        <FileUploadSection label="Vehicle Photo" currentFile={form.vehiclePhoto} onPress={() => handleFilePick('vehiclePhoto')} />


                        {/* Buttons */}
                        <View style={styles.buttonRow}>
                            <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
                                <Text style={styles.cancelText}>Cancel</Text>
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.addBtn} onPress={handleSubmit}>
                                <LinearGradient
                                    colors={['#e67e22', '#bb2525']}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                    style={styles.gradientBtn}
                                >
                                    <Text style={styles.addText}>
                                        {submitButtonText}
                                    </Text>
                                </LinearGradient>
                            </TouchableOpacity>
                        </View>
                    </ScrollView>
                </View>
            </View>
        </Modal>
    );
}

// --- STYLES (Based on AddDriverM's CSS structure) ---
const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.4)",
        justifyContent: "center",
        alignItems: "center",
    },
    modalBox: {
        width: "90%",
        maxHeight: "90%",
        backgroundColor: "#fff",
        borderRadius: 15,
        padding: 18,
        elevation: 10,
    },
    headerRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 6,
    },
    title: {
        fontSize: 20,
        fontWeight: "600",
        color: "#a00000",
    },
    requiredText: {
        color: '#b00000',
        fontSize: 12,
        marginBottom: 10,
        textAlign: 'center',
    },
    subText: {
        fontSize: 12,
        color: "#777",
        marginBottom: 10,
    },
    input: {
        backgroundColor: "#F5EDE3",
        borderRadius: 10,
        padding: 12,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: "#E2CDAA",
        height: 40,
        color: '#333', // Ensure text is visible
    },
    // Fixed date input container styles
    dateInputContainer: {
        backgroundColor: "#F5EDE3",
        borderRadius: 10,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: "#E2CDAA",
        flexDirection: 'row',
        alignItems: 'center',
        paddingRight: 12,
        height: 40,
    },
    dateInputText: {
        flex: 1,
        padding: 12,
        color: '#333',
        height: '100%',
    },
    fileBtn: {
        backgroundColor: "#EEDAC3",
        padding: 12,
        borderRadius: 10,
        marginVertical: 5,
        alignItems: "center",
    },
    fileText: {
        color: "#444",
        fontWeight: "600",
        height: 16,
    },
    currentFileText: {
        fontSize: 10,
        color: '#777',
        marginBottom: 10,
        marginTop: -5,
    },
    label: {
        marginTop: 10,
        fontWeight: "600",
        color: "#444",
    },
    previewImage: {
        width: 100,
        height: 100,
        borderRadius: 10,
        marginVertical: 5,
        alignSelf: "center",
    },
    buttonRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 10,
        marginBottom: 20,
    },
    serviceAddBtn: {
        flex: 0.3,
        backgroundColor: '#EEDAC3',
        padding: 12,
        borderRadius: 10,
        marginLeft: 10,
        justifyContent: 'center',
        alignItems: 'center',
        height: 40,
    },
    serviceAddText: {
        color: '#a00000',
        fontWeight: '600',
    },
    dateTagContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: 10,
    },
    dateTag: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#EEDAC3',
        borderRadius: 12,
        paddingHorizontal: 8,
        paddingVertical: 4,
        marginRight: 5,
        marginBottom: 5,
    },
    dateTagText: {
        fontSize: 12,
        color: '#444',
    },
    cancelBtn: {
        flex: 1,
        padding: 12,
        marginRight: 5,
        borderRadius: 10,
        backgroundColor: "#ddd",
        height: 50,
        justifyContent: 'center',
    },
    addBtn: {
        flex: 1,
        borderRadius: 10,
        overflow: 'hidden',
        marginLeft: 5,
        height: 50,
    },
    gradientBtn: {
        padding: 12,
        alignItems: "center",
        borderRadius: 10,
        height: '100%',
        justifyContent: 'center',
    },
    cancelText: {
        textAlign: "center",
        fontWeight: "600",
        color: "#444",
    },
    addText: {
        textAlign: "center",
        fontWeight: "600",
        color: "#fff",
    },
});