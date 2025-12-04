import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import DriverHome from '../../screens/driver_screens/DriverHome';
import DriverCustomDrawer from './DriverCustomDrawer'; // Import the Custom Content
import { StyleSheet } from 'react-native';
import { fontR, moderateScale, moderateScaleVertical } from '../../utils/responsive';
import { Fonts } from '../../utils/Constants';
import LoginScreen from '../../screens/authScreens/LoginScreen';
import DriverSettings from '../../screens/driver_screens/DriverSetting';
import StartRideScreen from '../../screens/driver_screens/StartRideScreen';
// Placeholder Screens (Ensure these files exist in your project)

const Drawer = createDrawerNavigator();

const DriverDrawerNavigator = () => {
    return (
        <Drawer.Navigator 
            initialRouteName="DriverDashboardHome"
            // 🎯 Key Fix: Use the custom component for the drawer content
            drawerContent={props => <DriverCustomDrawer {...props} />}
            screenOptions={{
                // Ensure the built-in header is OFF so DriverHome's custom header is used
                headerShown: false,
            }}
        >
            <Drawer.Screen 
                name="DriverDashboardHome" 
                component={DriverHome} 
                options={{ 
                    title: 'Home',
                    // Hides the Dashboard from the standard list of items, 
                    // relying on the custom component to render the links.
                    drawerItemStyle: { display: 'none' } 
                }}
            />
            
            {/* Register the Settings Screen (Target of the custom button) */}
            <Drawer.Screen 
                name="DriverSettings" 
                component={DriverSettings} 
                options={{ 
                    title: 'Settings',
                    drawerItemStyle: { display: 'none' } // Hide from default list
                }}
            />

            {/* Register the Login Screen (Target of the custom Logout button) */}
            <Drawer.Screen 
                name="LoginScreen" 
                component={LoginScreen} 
                options={{ 
                    title: 'Logout',
                    drawerItemStyle: { display: 'none' } // Hide from default list
                }}
            />
            <Drawer.Screen 
                name="StartRideScreen" 
                component={StartRideScreen} 
                options={{ 
                    title: 'Logout',
                    drawerItemStyle: { display: 'none' } // Hide from default list
                }}
            />
        </Drawer.Navigator>
    );
};

export default DriverDrawerNavigator;


const styles = StyleSheet.create({
    // 🎯 Applying scaling and fonts to the placeholder styles
    container: {
        flex: 1,
        // Use moderateScale for padding
        padding: moderateScale(20), 
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#e6f7ff',
    },
    title: {
        // Use fontR for fontSize
        fontSize: fontR(24), 
        fontWeight: 'bold',
        color: '#3e3e3e',
        marginBottom: moderateScaleVertical(8),
        // Apply a general font for the placeholder
        fontFamily: Fonts.HeadingPlayfair, 
    },
    subtitle: {
        // Use fontR for fontSize
        fontSize: fontR(16), 
        color: '#007AFF',
        marginBottom: moderateScaleVertical(20),
        fontFamily: Fonts.RegularGeorgia, // Apply a regular font
    }
});