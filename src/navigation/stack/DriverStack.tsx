// DriverHomeStack.js (New file - if you want to keep navigation clean)
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DriverHome from '../../screens/driver_screens/DriverHome';
import StartRideScreen from '../../screens/driver_screens/StartRideScreen';
import MapSelectionModal from '../../modals/driver/MapSelectionModal';

const Stack = createNativeStackNavigator();

const DriverHomeStack = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            {/* The main dashboard screen */}
            <Stack.Screen name="DashboardHome" component={DriverHome} />

            <Stack.Screen 
                name="StartRide" 
                component={StartRideScreen} 
            />

            <Stack.Screen 
                name="MapSelectionModal" 
                component={MapSelectionModal} 
                options={{ presentation: 'modal' }} // Opens as a modal over the StartRideScreen
            />


        </Stack.Navigator>
    );
};

export default DriverHomeStack;