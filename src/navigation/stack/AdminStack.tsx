// src/navigation/adminStack/AdminStack.tsx (or similar)
import { createStackNavigator } from '@react-navigation/stack';
import DriverMaster from '../../screens/admin_screens/DriverMaster'; // DriverMaster Screen
import SecurityMaster from '../../screens/admin_screens/SecurityMaster'; // SecurityMaster Screen
import AdminDashboardScreen from '../../screens/admin_screens/AdminDashboard';
import VehicleMasterScreen from '../../screens/admin_screens/VehicleMaster';
// ... other imports for VehicleMaster, Activity, Reports, etc.

const Stack = createStackNavigator();

const AdminStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      
      {/* 1. The starting point for the Admin flow */}
      <Stack.Screen 
        name="AdminDashboard" 
        component={AdminDashboardScreen} 
      />
      
      {/* 👈 2. Connect the screens that are targets of the custom sidebar */}
      <Stack.Screen 
        name="DriverMasterScreen" 
        component={DriverMaster} 
      />
      <Stack.Screen 
        name="SecurityMasterScreen" 
        component={SecurityMaster} 
      />
      <Stack.Screen
        name="VehicleMasterScreen" 
        component={VehicleMasterScreen} 
      />
     
      
    </Stack.Navigator>
  );
};

export default AdminStack;