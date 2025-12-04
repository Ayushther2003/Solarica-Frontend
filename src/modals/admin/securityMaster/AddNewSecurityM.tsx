import React, { useState } from "react";
import {
    Image,
    Modal,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
    PermissionsAndroid, // Needed for Android runtime permissions
    Alert, // For showing alerts
} from "react-native";
// --- RN CLI Community Imports ---
import Ionicons from 'react-native-vector-icons/Ionicons'; // Replaced @expo/vector-icons
import LinearGradient from 'react-native-linear-gradient'; // Replaced expo-linear-gradient
import * as ImagePicker from 'react-native-image-picker'; // Replaced expo-image-picker
// ---

const AddNewSecurityM = ({ visible, onClose, onSubmit }) => {
    // States for text inputs
    const [email, setEmail] = useState("");
    const [mobile, setMobile] = useState("");
    const [password, setPassword] = useState("");
    const [fullName, setFullName] = useState("");
    const [aadhaar, setAadhaar] = useState("");
    const [gender, setGender] = useState("");
    const [dob, setDob] = useState("");
    const [weaponId, setWeaponId] = useState("");
    const [weaponName, setWeaponName] = useState("");

    // States for image URIs
    const [weaponLicensePhoto, setWeaponLicensePhoto] = useState(null);
    const [aadhaarCardPhoto, setAadhaarCardPhoto] = useState(null);
    const [profilePhoto, setProfilePhoto] = useState(null);

    // --- UPDATED pickImage FUNCTION FOR react-native-image-picker ---
    const pickImage = async (setImage) => {
        // Handle Android permission check at runtime
        if (Platform.OS === 'android') {
            const granted = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
                {
                    title: "Storage Permission",
                    message: "App needs access to your storage to pick photos.",
                    buttonPositive: "OK",
                }
            );
            if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
                Alert.alert("Permission Denied", "Cannot access photos without storage permission.");
                return;
            }
        }

        ImagePicker.launchImageLibrary(
            {
                mediaType: 'photo',
                quality: 0.5,
                // New module uses a callback or promise resolved object
            },
            (response) => {
                if (response.didCancel) {
                    // console.log('User cancelled image picker');
                } else if (response.errorCode) {
                    // console.log('ImagePicker Error: ', response.errorMessage);
                } else if (response.assets && response.assets.length > 0) {
                    // Use the URI from the first asset in the response
                    setImage(response.assets[0].uri); 
                }
            }
        );
    };

    const handleSubmit = () => {
        const data = {
            email,
            mobile,
            password,
            fullName,
            aadhaar,
            gender,
            dob,
            weaponId,
            weaponName,
            weaponLicensePhoto,
            aadhaarCardPhoto,
            profilePhoto,
        };
        onSubmit(data);
        // Optional: Close modal after submission
        // onClose(); 
    };

    return (
        <Modal visible={visible} transparent animationType="fade">
            <View style={styles.overlay}>
                <View style={styles.modalBox}>
                    <View style={styles.headerRow}>
                        <Text style={styles.title}>Add New Security</Text>

                        <TouchableOpacity onPress={onClose}>
                            <Ionicons name="close" size={24} color="#b00000" />
                        </TouchableOpacity>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false}>
                        <Text style={styles.subText}>
                            Role will be automatically set to "Security".{"\n"}
                            <Text style={{ color: "red" }}>*</Text> Fields marked with * are
                            required.
                        </Text>

                        <TextInput
                            placeholder="Email Address *"
                            style={styles.input}
                            value={email}
                            onChangeText={setEmail}
                            keyboardType="email-address"
                            autoCapitalize="none"
                        />
                        <TextInput
                            placeholder="Mobile Number *"
                            style={styles.input}
                            value={mobile}
                            onChangeText={setMobile}
                            keyboardType="phone-pad"
                        />
                        <TextInput
                            placeholder="Password *"
                            secureTextEntry
                            style={styles.input}
                            value={password}
                            onChangeText={setPassword}
                        />
                        <TextInput
                            placeholder="Full Name"
                            style={styles.input}
                            value={fullName}
                            onChangeText={setFullName}
                        />
                        <TextInput
                            placeholder="Aadhar Number"
                            style={styles.input}
                            value={aadhaar}
                            onChangeText={setAadhaar}
                            keyboardType="numeric"
                        />
                        <TextInput
                            placeholder="Gender"
                            style={styles.input}
                            value={gender}
                            onChangeText={setGender}
                        />
                        {/* NOTE: For DOB, consider using a proper DatePicker component */}
                        <TextInput
                            placeholder="Date of Birth (DD/MM/YYYY)"
                            style={styles.input}
                            value={dob}
                            onChangeText={setDob}
                        />

                        {/* New fields */}
                        <TextInput
                            placeholder="Weapon ID"
                            style={styles.input}
                            value={weaponId}
                            onChangeText={setWeaponId}
                        />
                        <TextInput
                            placeholder="Weapon Name"
                            style={styles.input}
                            value={weaponName}
                            onChangeText={setWeaponName}
                        />

                        {/* Image pickers */}
                        <Text style={styles.label}>Weapon License Photo</Text>
                        <TouchableOpacity
                            style={styles.fileBtn}
                            onPress={() => pickImage(setWeaponLicensePhoto)}
                        >
                            <Text style={styles.fileText}>
                                {weaponLicensePhoto ? "Change File" : "Choose File"}
                            </Text>
                        </TouchableOpacity>
                        {weaponLicensePhoto && (
                            <Image source={{ uri: weaponLicensePhoto }} style={styles.previewImage} />
                        )}

                        <Text style={styles.label}>Aadhaar Card Photo</Text>
                        <TouchableOpacity
                            style={styles.fileBtn}
                            onPress={() => pickImage(setAadhaarCardPhoto)}
                        >
                            <Text style={styles.fileText}>
                                {aadhaarCardPhoto ? "Change File" : "Choose File"}
                            </Text>
                        </TouchableOpacity>
                        {aadhaarCardPhoto && (
                            <Image source={{ uri: aadhaarCardPhoto }} style={styles.previewImage} />
                        )}

                        <Text style={styles.label}>Profile Photo</Text>
                        <TouchableOpacity
                            style={styles.fileBtn}
                            onPress={() => pickImage(setProfilePhoto)}
                        >
                            <Text style={styles.fileText}>
                                {profilePhoto ? "Change File" : "Choose File"}
                            </Text>
                        </TouchableOpacity>
                        {profilePhoto && (
                            <Image source={{ uri: profilePhoto }} style={styles.previewImage} />
                        )}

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
                                    {/* Handle Pressable Text by moving onPress to TouchableOpacity */}
                                    <Text style={styles.addText}>
                                        Add Security
                                    </Text>
                                </LinearGradient>
                            </TouchableOpacity>
                        </View>
                    </ScrollView>
                </View>
            </View>
        </Modal>
    );
};

export default AddNewSecurityM;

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
        height: 48, // Added height for consistency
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
        marginBottom: 20, // Added margin for spacing at bottom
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
        marginLeft: 5, // Use marginLeft instead of marginBottom for consistency
        borderRadius: 10,
        overflow: 'hidden', // Needed to clip gradient corners
    },
    gradientBtn: {
        padding: 12,
        alignItems: "center",
        borderRadius: 10,
        height: 48, // Added height for consistency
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