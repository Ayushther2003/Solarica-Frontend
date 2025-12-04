import React from "react";
import { Modal, View, Text, StyleSheet, Pressable } from "react-native";

export default function DeleteM({ visible, onCancel, onDelete }) {
    return (
        <Modal transparent animationType="fade" visible={visible}>
            <View style={styles.overlay}>
                <View style={styles.modalBox}>
                    <Text style={styles.title}>Confirm Delete</Text>

                    <Text style={styles.message}>
                        Are you sure you want to delete this driver?
                    </Text>

                    <Text style={styles.warning}>
                        This action cannot be undone. All associated data will be 
                        permanently removed.
                    </Text>

                    <View style={styles.buttonRow}>
                        <Pressable style={styles.cancelBtn} onPress={onCancel}>
                            <Text style={styles.cancelText}>Cancel</Text>
                        </Pressable>

                        <Pressable style={styles.deleteBtn} onPress={onDelete}>
                            <Text style={styles.deleteText}>Delete</Text>
                        </Pressable>
                    </View>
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
        width: "80%",
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 20,
        elevation: 6,

        // Strong red border added
        borderWidth: 2,
        borderColor: "#c0392b",
    },

    title: {
        fontSize: 22,
        fontWeight: "600",
        color: "#c0392b",
        textAlign: "center",
    },

    message: {
        marginTop: 12,
        fontSize: 16,
        textAlign: "center",
        color: "#444",
    },

    warning: {
        marginTop: 8,
        fontSize: 13,
        textAlign: "center",
        color: "#b33",
    },

    buttonRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 20,
    },

    cancelBtn: {
        flex: 1,
        marginRight: 10,
        paddingVertical: 12,
        borderWidth: 1,
        borderRadius: 10,
        borderColor: "#d5d5d5",
        backgroundColor: "#fff",
    },

    cancelText: {
        textAlign: "center",
        fontSize: 16,
        color: "#444",
    },

    deleteBtn: {
        flex: 1,
        marginLeft: 10,
        paddingVertical: 12,
        borderRadius: 10,
        backgroundColor: "#e63946",
    },

    deleteText: {
        textAlign: "center",
        fontSize: 16,
        color: "#fff",
        fontWeight: "600",
    },
});