import { createNativeStackNavigator } from '@react-navigation/native-stack';

import AccueilScreen from '../screens/AccueilScreen';
import AjouterScreen from '../screens/AjouterScreen';
import DetailScreen from '../screens/DetailScreen';

const Stack = createNativeStackNavigator();

// Pile de navigation de l'onglet "Tâches" : Accueil → Ajouter → Detail.
export default function AccueilStack() {
  return (
    <Stack.Navigator initialRouteName="Accueil" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Accueil" component={AccueilScreen} />
      <Stack.Screen name="Ajouter" component={AjouterScreen} />
      <Stack.Screen name="Detail" component={DetailScreen} />
    </Stack.Navigator>
  );
}
