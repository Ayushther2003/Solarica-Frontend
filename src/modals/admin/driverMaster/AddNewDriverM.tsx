import React from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Modal,
    StyleSheet,
    ScrollView,
} from "react-native";
// --- Community CLI Import ---
import Ionicons from 'react-native-vector-icons/Ionicons'; 
// ---

const AddNewDriverM = ({ visible, onClose, onSubmit }) => {
    // In a real application, you would manage state here for all inputs (email, mobile, etc.)
    // and handle file selection for the photos.

    return (
        <Modal visible={visible} transparent animationType="fade">
            <View style={styles.overlay}>
                <View style={styles.modalBox}>
                    <View style={styles.headerRow}>
                        <Text style={styles.title}>Add New Driver</Text>

                        <TouchableOpacity onPress={onClose}>
                            {/* FIX: Using Ionicons from react-native-vector-icons */}
                            <Ionicons name="close" size={24} color="#b00000" />
                        </TouchableOpacity>
                    </View>

                    <Text style={styles.subText}>
                        Role will be automatically set to "Driver". {"\n"}
                        <Text style={{ color: "red" }}>*</Text> Fields marked with * are required.
                    </Text>

                    <ScrollView showsVerticalScrollIndicator={false}>

                        <TextInput placeholder="Email Address *" style={styles.input} keyboardType="email-address" autoCapitalize="none" />
                        <TextInput placeholder="Mobile Number *" style={styles.input} keyboardType="number-pad" />
                        <TextInput placeholder="Password *" secureTextEntry style={styles.input} />
                        <TextInput placeholder="Full Name" style={styles.input} />
                        <TextInput placeholder="Aadhar Number" style={styles.input} keyboardType="number-pad" />
                        <TextInput placeholder="Gender" style={styles.input} />
                        <TextInput placeholder="Date of Birth (DD/MM/YYYY)" style={styles.input} />
                        <TextInput placeholder="License Expiry Date (DD/MM/YYYY)" style={styles.input} />

                        {/* Profile Photo */}
                        <TouchableOpacity style={styles.fileBtn} onPress={() => console.log('Handle Profile Photo upload')}>
                            <Text style={styles.fileText}>Choose Profile Photo</Text>
                        </TouchableOpacity>

                        {/* Aadhar Card Photo */}
                        <TouchableOpacity style={styles.fileBtn} onPress={() => console.log('Handle Aadhar Photo upload')}>
                            <Text style={styles.fileText}>Choose Aadhar Card Photo</Text>
                        </TouchableOpacity>

                        {/* License Photo */}
                        <TouchableOpacity style={styles.fileBtn} onPress={() => console.log('Handle License Photo upload')}>
                            <Text style={styles.fileText}>Choose License Photo</Text>
                        </TouchableOpacity>

                        {/* Buttons */}
                        <View style={styles.buttonRow}>
                            <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
                                <Text style={styles.cancelText}>Cancel</Text>
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.addBtn} onPress={onSubmit}>
                                <Text style={styles.addText}>Add Driver</Text>
                            </TouchableOpacity>
                        </View>

                    </ScrollView>
                </View>
            </View>
        </Modal>
    );
};

export default AddNewDriverM;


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
    },
    fileBtn: {
        backgroundColor: "#EEDAC3",
        padding: 12,
        borderRadius: 10,
        marginVertical: 5,
    },
    fileText: {
        textAlign: "center",
        color: "#444",
    },
    buttonRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 10,
    },
    cancelBtn: {
        flex: 1,
        padding: 12,
        marginRight: 5,
        borderRadius: 10,
        backgroundColor: "#ddd",
    },
    addBtn: {
        flex: 1,
        padding: 12,
        marginLeft: 5,
        borderRadius: 10,
        backgroundColor: "#e67e22",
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