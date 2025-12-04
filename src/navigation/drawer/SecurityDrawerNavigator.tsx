import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { View, Text, StyleSheet } from 'react-native'; // Keeping these imports for completeness, though not strictly used in the Navigator component itself
import SecurityHome from '../../screens/security_screens/SecurityHome';
import SecurityCustomDrawer from './SecurityCustomDrawer';

const Drawer = createDrawerNavigator();

const SecurityDrawerNavigator = () => {
    return (
        <Drawer.Navigator 
            initialRouteName="SecurityDashboard"
             drawerContent={props => <SecurityCustomDrawer {...props} />}
            // --- ADDITION HERE ---
            screenOptions={{
                headerShown: false, // This hides the header for all screens in this navigator
            }}
            // ---------------------
        >
            <Drawer.Screen 
                name="SecurityDashboard" 
                component={SecurityHome} 
            />
            {/* Add more security screens here, e.g., <Drawer.Screen name="IncidentReport" component={IncidentReportScreen} /> */}
        </Drawer.Navigator>
    );
};

export default SecurityDrawerNavigator;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f0fff0',
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#3e3e3e',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: '#5c9405',
        marginBottom: 20,
    }
});