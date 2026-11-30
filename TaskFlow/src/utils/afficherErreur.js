import { Alert, Platform } from 'react-native';

export function afficherErreur(titre, message) {
  if (Platform.OS === 'web') {
    window.alert(`${titre}\n\n${message}`);
  } else {
    Alert.alert(titre, message);
  }
}
