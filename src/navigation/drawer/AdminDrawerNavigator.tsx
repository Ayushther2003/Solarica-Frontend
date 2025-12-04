// src/navigation/drawer/AdminDrawerNavigator.tsx
import { createDrawerNavigator } from '@react-navigation/drawer';
import AdminStack from '../stack/AdminStack';

const Drawer = createDrawerNavigator();

const AdminDrawerNavigator = () => {
  return (
    <Drawer.Navigator screenOptions={{ headerShown: false }}>
      
      {/* 👈 CONNECT THE ENTIRE STACK HERE */}
      <Drawer.Screen 
        name="AdminRoot" 
        component={AdminStack} 
      />
      
     
      
    </Drawer.Navigator>
  );
};

export default AdminDrawerNavigator;