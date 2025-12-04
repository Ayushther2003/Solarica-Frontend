import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { fontR } from '../../utils/responsive'; // Your custom scaling utility

// IMPORTANT: Replace with your actual Google Maps API Key
const GOOGLE_PLACES_API_KEY = 'AIzaSyCguISaPQldeyP182Ik6XJUPgBZKaFmcpQ'; 

export default function MapSelectionModal({ navigation, route }) {
    const { onSelectLocation } = route.params;

    return (
        <View style={modalStyles.container}>
            <View style={modalStyles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <MaterialIcons name="close" size={fontR(24)} color="#333" />
                </TouchableOpacity>
                <Text style={modalStyles.headerText}>Search Location</Text>
            </View>

            <GooglePlacesAutocomplete
                placeholder='Search for a starting point...'
                onPress={(data, details = null) => {
                    // When a place is selected, extract the address and coordinates
                    const fullAddress = data.description;
                    const coords = details.geometry.location; // { lat, lng }
                    
                    // Call the callback function passed from StartRideScreen
                    onSelectLocation(fullAddress); 
                    
                    // Close the modal
                    navigation.goBack();
                }}
                query={{
                    key: GOOGLE_PLACES_API_KEY, // Use your actual key
                    language: 'en',
                }}
                fetchDetails={true}
                styles={{
                    container: {
                        flex: 0,
                        paddingHorizontal: 15,
                        marginTop: 10,
                    },
                    textInput: {
                        height: 44,
                        fontSize: fontR(16),
                        borderRadius: 8,
                        borderColor: '#ddd',
                        borderWidth: 1,
                        paddingLeft: 10,
                    },
                }}
            />
            
            <View style={modalStyles.footer}>
                <Text style={modalStyles.footerText}>Powered by Google</Text>
            </View>
        </View>
    );
}

const modalStyles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    headerText: {
        fontSize: fontR(18),
        fontWeight: 'bold',
        marginLeft: 10,
    },
    footer: {
        padding: 15,
        alignItems: 'center',
    },
    footerText: {
        fontSize: fontR(12),
        color: '#aaa',
    }
});