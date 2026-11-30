import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';

import ProfilScreen from '../screens/ProfilScreen';
import { COULEURS } from '../styles/couleurs';
import AccueilStack from './AccueilStack';

const Tab = createBottomTabNavigator();

function IconeOnglet({ symbole, color }) {
  return <Text style={{ color, fontSize: 20 }}>{symbole}</Text>;
}

// Navigation principale par onglets : "Tâches" (pile) et "Profil".
export default function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COULEURS.primaire,
        tabBarInactiveTintColor: COULEURS.muted,
      }}>
      <Tab.Screen
        name="Taches"
        component={AccueilStack}
        options={{
          title: 'Tâches',
          tabBarIcon: ({ color }) => <IconeOnglet symbole="☑" color={color} />,
        }}
      />
      <Tab.Screen
        name="Profil"
        component={ProfilScreen}
        options={{
          tabBarIcon: ({ color }) => <IconeOnglet symbole="☺" color={color} />,
        }}
      />
    </Tab.Navigator>
  );
}
