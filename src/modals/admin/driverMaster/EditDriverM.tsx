// @ts-nocheck
import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Modal,
    StyleSheet,
    ScrollView,
    Image,
} from "react-native";
// --- Community CLI Imports ---
import Ionicons from 'react-native-vector-icons/Ionicons'; 
import LinearGradient from 'react-native-linear-gradient'; 
// ---

const EditDriverM = ({ visible, onClose, driverData, onUpdate }) => {
    // Initialize state with driverData defaults or empty strings
    const [email, setEmail] = useState(driverData?.email || "");
    const [mobile, setMobile] = useState(driverData?.mobile || "");
    const [fullName, setFullName] = useState(driverData?.fullName || "");
    const [aadhaar, setAadhaar] = useState(driverData?.aadhaar || "");
    const [gender, setGender] = useState(driverData?.gender || "Female");
    const [dob, setDob] = useState(driverData?.dob || "");
    const [expiry, setExpiry] = useState(driverData?.expiry || "");
    const [password, setPassword] = useState("");
    const [secureText, setSecureText] = useState(true);

    const handleUpdatePress = () => {
        // Collect all data for update
        onUpdate({
            id: driverData?.id, // Ensure ID is passed for database update
            email,
            mobile,
            fullName,
            aadhaar,
            gender,
            dob,
            expiry,
            // Only pass password if it was changed
            password: password || undefined, 
        });
    };

    return (
        <Modal visible={visible} transparent animationType="fade">
            <View style={styles.overlay}>
                <View style={styles.modalBox}>
                    
                    {/* Header */}
                    <View style={styles.headerRow}>
                        <Text style={styles.title}>Edit Driver</Text>
                        <TouchableOpacity onPress={onClose}>
                            {/* FIX: Using Ionicons from react-native-vector-icons */}
                            <Ionicons name="close" size={26} color="#b00000" />
                        </TouchableOpacity>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false}>

                        {/* Email + Mobile */}
                        <View style={styles.row}>
                            <View style={styles.labeledField}>
                                <Text style={styles.label}>Email Address</Text>
                                <TextInput
                                    style={styles.input}
                                    value={email}
                                    onChangeText={setEmail}
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                />
                            </View>

                            <View style={styles.labeledField}>
                                <Text style={styles.label}>Mobile Number</Text>
                                <TextInput
                                    style={styles.input}
                                    value={mobile}
                                    onChangeText={setMobile}
                                    keyboardType="phone-pad"
                                />
                            </View>
                        </View>

                        {/* Name + Aadhar */}
                        <View style={styles.row}>
                            <View style={styles.labeledField}>
                                <Text style={styles.label}>Full Name</Text>
                                <TextInput
                                    style={styles.input}
                                    value={fullName}
                                    onChangeText={setFullName}
                                />
                            </View>

                            <View style={styles.labeledField}>
                                <Text style={styles.label}>Aadhar Number</Text>
                                <TextInput
                                    style={styles.input}
                                    value={aadhaar}
                                    onChangeText={setAadhaar}
                                    keyboardType="number-pad"
                                />
                            </View>
                        </View>

                        {/* Gender + DOB */}
                        <View style={styles.row}>
                            <View style={styles.labeledField}>
                                <Text style={styles.label}>Gender</Text>
                                <TouchableOpacity
                                    style={styles.dropdown}
                                    onPress={() =>
                                        setGender(gender === "Male" ? "Female" : "Male")
                                    }
                                >
                                    <Text style={styles.dropdownText}>{gender}</Text>
                                    {/* FIX: Using Ionicons from react-native-vector-icons */}
                                    <Ionicons name="caret-down" size={18} color="#555" />
                                </TouchableOpacity>
                            </View>

                            <View style={styles.labeledField}>
                                <Text style={styles.label}>Date of Birth</Text>
                                {/* NOTE: This TouchableOpacity is a placeholder for a DatePicker/Calendar modal */}
                                <TouchableOpacity
                                    style={styles.dateInput}
                                    onPress={() => console.log("Open Date Picker for DOB")}
                                >
                                    <Text style={styles.dateText}>{dob || "Select DOB"}</Text>
                                    {/* FIX: Using Ionicons from react-native-vector-icons */}
                                    <Ionicons name="calendar" size={20} color="#555" />
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* License Expiry */}
                        <View style={styles.labeledField}>
                            <Text style={styles.label}>License Expiry Date</Text>
                            {/* NOTE: This TouchableOpacity is a placeholder for a DatePicker/Calendar modal */}
                            <TouchableOpacity
                                style={styles.dateInput}
                                onPress={() => console.log("Open Date Picker for Expiry")}
                            >
                                <Text style={styles.dateText}>{expiry || "Select Expiry"}</Text>
                                {/* FIX: Using Ionicons from react-native-vector-icons */}
                                <Ionicons name="calendar" size={20} color="#555" />
                            </TouchableOpacity>
                        </View>

                        {/* Photo Row (Displays current photos/placeholders) */}
                        <View style={styles.photoRow}>
                            {/* Placeholder/Display for Profile Photo */}
                            <View style={styles.photoBox}>
                                <Image
                                    source={{ uri: driverData?.profilePhotoUri || driverData?.profile }}
                                    style={styles.photo}
                                />
                                <Text style={styles.photoLabel}>Profile Photo</Text>
                            </View>

                            {/* Placeholder/Display for Aadhar Photo */}
                            <View style={styles.photoBox}>
                                <Image
                                    source={{ uri: driverData?.aadhaarPhoto }}
                                    style={styles.photo}
                                />
                                <Text style={styles.photoLabel}>Aadhar Photo</Text>
                            </View>

                            {/* Placeholder/Display for License Photo */}
                            <View style={styles.photoBox}>
                                <Image
                                    source={{ uri: driverData?.licensePhoto }}
                                    style={styles.photo}
                                />
                                <Text style={styles.photoLabel}>License Photo</Text>
                            </View>
                        </View>

                        {/* Password */}
                        <View style={{ marginTop: 10 }}>
                            <Text style={styles.label}>Password</Text>
                            <TextInput
                                style={styles.inputFull}
                                value={password}
                                onChangeText={setPassword}
                                placeholder="Leave empty to keep current"
                                secureTextEntry={secureText}
                            />

                            <TouchableOpacity
                                style={styles.eyeIcon}
                                onPress={() => setSecureText(!secureText)}
                            >
                                {/* FIX: Using Ionicons from react-native-vector-icons */}
                                <Ionicons
                                    name={secureText ? "eye-off" : "eye"}
                                    size={20}
                                    color="#555"
                                />
                            </TouchableOpacity>
                        </View>

                        {/* Buttons */}
                        <View style={styles.buttonRow}>
                            
                            {/* Cancel */}
                            <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
                                <Text style={styles.cancelText}>Cancel</Text>
                            </TouchableOpacity>

                            {/* Gradient Update Button */}
                            <TouchableOpacity
                                style={{ flex: 1, marginLeft: 6 }}
                                onPress={handleUpdatePress}
                            >
                                {/* FIX: Using react-native-linear-gradient component */}
                                <LinearGradient
                                    colors={["#f39c12", "#e74c3c"]} // Orange → Red
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                    style={styles.updateGradient}
                                >
                                    <Text style={styles.updateText}>Update Driver</Text>
                                </LinearGradient>
                            </TouchableOpacity>
                        </View>

                    </ScrollView>
                </View>
            </View>
        </Modal>
    );
};
export default EditDriverM;


/* --------------------------------------------- */
/* STYLES                       */
/* --------------------------------------------- */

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
        marginBottom: 10,
    },
    title: {
        fontSize: 22,
        fontWeight: "600",
        color: "#a00000",
    },

    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 10,
    },

    labeledField: {
        width: "48%",
    },
    label: {
        fontSize: 12,
        color: "#6a5f52",
        marginBottom: 3,
        marginLeft: 4,
    },

    input: {
        backgroundColor: "#F5EDE3",
        borderRadius: 10,
        padding: 12,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: "#E2CDAA",
    },
    inputFull: {
        backgroundColor: "#F5EDE3",
        borderRadius: 10,
        padding: 12,
        marginVertical: 8,
        borderWidth: 1,
        borderColor: "#E2CDAA",
    },

    dropdown: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "#F5EDE3",
        padding: 12,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "#E2CDAA",
    },

    dropdownText: {
        color: "#555",
    },

    dateInput: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "#F5EDE3",
        padding: 12,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "#E2CDAA",
    },

    dateText: {
        color: "#444",
    },

    photoRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 10,
        marginBottom: 15,
    },

    photoBox: {
        width: "30%",
        height: 120,
        backgroundColor: "#FFF1E0",
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "#E2CDAA",
        alignItems: "center",
        justifyContent: "center",
    },

    photo: {
        width: "95%",
        height: "70%",
        borderRadius: 8,
        resizeMode: "cover",
    },

    photoLabel: {
        marginTop: 5,
        fontSize: 12,
        color: "#555",
        textAlign: "center",
    },

    eyeIcon: {
        position: "absolute",
        right: 20,
        top: 42,
    },

    buttonRow: {
        flexDirection: "row",
        marginTop: 15,
    },

    cancelBtn: {
        flex: 1,
        backgroundColor: "#ddd",
        padding: 12,
        borderRadius: 10,
        marginRight: 6,
    },

    updateGradient: {
        padding: 12,
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
    },

    cancelText: {
        textAlign: "center",
        fontWeight: "600",
        color: "#444",
    },
    updateText: {
        textAlign: "center",
        fontWeight: "600",
        color: "#fff",
    },
});