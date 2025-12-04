
import React, { useState } from "react";
import {
    Image,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
// --- RN CLI Community Imports ---
import Ionicons from 'react-native-vector-icons/Ionicons'; // Replaced @expo/vector-icons
import LinearGradient from 'react-native-linear-gradient'; // Replaced expo-linear-gradient
// ---

// NOTE: The component is named EditSecurityM but references 'driverData' and 'Edit Driver' repeatedly.
// For the purpose of conversion, I've left the original variables and logic intact,
// but the 'Edit Driver' header text remains.

const EditSecurityM = ({ visible, onClose, driverData, onUpdate }) => {
    // State initialization is correct for RN CLI
    const [email, setEmail] = useState(driverData?.email || "");
    const [mobile, setMobile] = useState(driverData?.mobile || "");
    const [fullName, setFullName] = useState(driverData?.fullName || "");
    const [aadhaar, setAadhaar] = useState(driverData?.aadhaar || "");
    const [gender, setGender] = useState(driverData?.gender || "Female");
    // NOTE: Date Picker logic (onPress) is simplified. In a real app, you'd integrate a DatePickerModal (e.g., @react-native-community/datetimepicker)
    const [dob, setDob] = useState(driverData?.dob || "");
    const [expiry, setExpiry] = useState(driverData?.expiry || "");
    const [password, setPassword] = useState("");
    const [secureText, setSecureText] = useState(true);

    return (
        <Modal visible={visible} transparent animationType="fade">
            <View style={styles.overlay}>
                <View style={styles.modalBox}>

                    {/* Header */}
                    <View style={styles.headerRow}>
                        {/* Title still says 'Edit Driver' based on original code */}
                        <Text style={styles.title}>Edit Driver</Text> 
                        <TouchableOpacity onPress={onClose}>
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
                                    keyboardType="numeric"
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
                                    <Ionicons name="caret-down" size={18} color="#555" />
                                </TouchableOpacity>
                            </View>

                            <View style={styles.labeledField}>
                                <Text style={styles.label}>Date of Birth</Text>
                                {/* NOTE: This is a placeholder for a real DatePicker component */}
                                <TouchableOpacity
                                    style={styles.dateInput}
                                    onPress={() => setDob(new Date().toLocaleDateString())}
                                >
                                    <Text style={styles.dateText}>{dob || "Select DOB"}</Text>
                                    <Ionicons name="calendar" size={20} color="#555" />
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* License Expiry */}
                        <View style={styles.labeledFieldFull}>
                            <Text style={styles.label}>License Expiry Date</Text>
                            {/* NOTE: This is a placeholder for a real DatePicker component */}
                            <TouchableOpacity
                                style={styles.dateInput}
                                onPress={() => setExpiry(new Date().toLocaleDateString())}
                            >
                                <Text style={styles.dateText}>{expiry || "Select Expiry"}</Text>
                                <Ionicons name="calendar" size={20} color="#555" />
                            </TouchableOpacity>
                        </View>

                        {/* Photo Row */}
                        <View style={styles.photoRow}>
                            <View style={styles.photoBox}>
                                <Image
                                    source={{ uri: driverData?.profile }}
                                    style={styles.photo}
                                />
                                <Text style={styles.photoLabel}>Profile Photo</Text>
                            </View>

                            <View style={styles.photoBox}>
                                <Image
                                    source={{ uri: driverData?.aadhaarPhoto }}
                                    style={styles.photo}
                                />
                                <Text style={styles.photoLabel}>Aadhar Photo</Text>
                            </View>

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
                                style={styles.updateTouchArea}
                                onPress={() =>
                                    onUpdate({
                                        email,
                                        mobile,
                                        fullName,
                                        aadhaar,
                                        gender,
                                        dob,
                                        expiry,
                                        password,
                                    })
                                }
                            >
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

export default EditSecurityM;


/* --------------------------------------------- */
/*                STYLES                         */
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
        marginBottom: 5, // Added margin for separation
    },
    
    labeledField: {
        width: "48%",
        marginBottom: 10, // Moved margin from input to container
    },
    labeledFieldFull: { // Added for the License Expiry Date field
        marginBottom: 10,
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
        // Removed marginBottom: 10 as it's now on labeledField
        borderWidth: 1,
        borderColor: "#E2CDAA",
        height: 48, // Defined height for consistency
    },
    inputFull: {
        backgroundColor: "#F5EDE3",
        borderRadius: 10,
        padding: 12,
        marginVertical: 8,
        borderWidth: 1,
        borderColor: "#E2CDAA",
        height: 48, // Defined height for consistency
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
        height: 48, // Defined height for consistency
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
        height: 48, // Defined height for consistency
    },

    dateText: {
        color: "#444",
    },

    photoRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 10,
        marginBottom: 10, // Added margin bottom for spacing before buttons/password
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
        marginBottom: 20, // Added margin for spacing below buttons
    },

    cancelBtn: {
        flex: 1,
        backgroundColor: "#ddd",
        padding: 12,
        borderRadius: 10,
        marginRight: 6,
    },
    
    updateTouchArea: { // Separate style for the TouchableOpacity
        flex: 1, 
        marginLeft: 6
    },

    updateGradient: {
        padding: 12,
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
        height: '100%' // Ensure gradient fills the touchable area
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