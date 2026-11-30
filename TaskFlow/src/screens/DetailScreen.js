import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { COULEURS } from '../styles/couleurs';
import { stylesCommuns } from '../styles/communs';

export default function DetailScreen({ navigation, route }) {
  // Paramètres transmis par AccueilScreen via navigation.navigate('Detail', {...}).
  const { id, titre, categorie, terminee } = route.params ?? {};

  // Renvoie l'id de la tâche à AccueilScreen, qui détient le state des tâches.
  // "cle" rend chaque demande unique, pour qu'Accueil ne la traite qu'une fois.
  function marquerTerminee() {
    navigation.popTo('Accueil', {
      tacheTerminee: { id, cle: Date.now().toString() },
    });
  }

  return (
    <SafeAreaView edges={['top']} style={stylesCommuns.safeArea}>
      <View style={styles.container}>
        <Pressable
          accessibilityLabel="Retour à la liste des tâches"
          accessibilityRole="button"
          onPress={() => navigation.goBack()}
          style={({ pressed }) => [styles.backButton, pressed && stylesCommuns.pressed]}>
          <Text style={styles.backText}>‹ Retour</Text>
        </Pressable>

        <Text style={styles.heading}>Détail de la tâche</Text>
        <View style={styles.card}>
          <Text style={styles.title}>{titre ?? 'Tâche introuvable'}</Text>
          <Text style={styles.info}>Identifiant : {id ?? '—'}</Text>
          <Text style={styles.category}>Catégorie : {categorie ?? 'Autre'}</Text>
          <Text style={styles.status}>
            {terminee ? 'Tâche terminée' : 'Tâche à faire'}
          </Text>
        </View>

        <Pressable
          accessibilityLabel="Marquer la tâche comme terminée"
          accessibilityRole="button"
          disabled={terminee}
          onPress={marquerTerminee}
          style={({ pressed }) => [
            styles.doneButton,
            terminee && styles.disabledButton,
            pressed && stylesCommuns.pressed,
          ]}>
          <Text style={styles.doneButtonText}>
            {terminee ? 'Tâche déjà terminée' : 'Marquer terminée'}
          </Text>
        </Pressable>

        <Pressable
          accessibilityLabel="Retour à la liste des tâches"
          accessibilityRole="button"
          onPress={() => navigation.goBack()}
          style={({ pressed }) => [styles.secondaryButton, pressed && stylesCommuns.pressed]}>
          <Text style={styles.secondaryButtonText}>Retour</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: 8,
  },
  backText: {
    color: COULEURS.primaire,
    fontSize: 16,
    fontWeight: '600',
  },
  heading: {
    color: COULEURS.primaire,
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 24,
    marginTop: 16,
  },
  card: {
    borderColor: COULEURS.bordure,
    borderRadius: 12,
    borderWidth: 1,
    padding: 20,
  },
  title: {
    color: COULEURS.texte,
    fontSize: 22,
    fontWeight: '700',
  },
  info: {
    color: COULEURS.muted,
    fontSize: 14,
    marginTop: 8,
  },
  category: {
    color: COULEURS.primaire,
    fontSize: 15,
    marginTop: 16,
  },
  status: {
    color: COULEURS.muted,
    fontSize: 15,
    marginTop: 12,
  },
  doneButton: {
    alignItems: 'center',
    backgroundColor: COULEURS.primaire,
    borderRadius: 12,
    marginTop: 24,
    paddingVertical: 15,
  },
  disabledButton: {
    opacity: 0.45,
  },
  doneButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryButton: {
    alignItems: 'center',
    marginTop: 8,
    paddingVertical: 12,
  },
  secondaryButtonText: {
    color: COULEURS.primaire,
    fontSize: 16,
  },
});