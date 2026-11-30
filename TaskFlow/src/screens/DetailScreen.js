import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { modifierTache } from '../services/api';
import { COULEURS } from '../styles/couleurs';
import { stylesCommuns } from '../styles/communs';
import { afficherErreur } from '../utils/afficherErreur';

export default function DetailScreen({ navigation, route }) {
  // Tâche transmise par AccueilScreen via navigation.navigate('Detail', { tache }).
  // On la garde dans un state pour pouvoir l'actualiser après la bascule.
  const [tache, setTache] = useState(route.params?.tache ?? null);
  const [envoi, setEnvoi] = useState(false);

  // Bascule terminée / à faire dans la base, puis affiche la tâche renvoyée par l'API.
  async function basculerTerminee() {
    setEnvoi(true);
    try {
      const tacheAJour = await modifierTache(tache.id, { terminee: !tache.terminee });
      setTache(tacheAJour);
    } catch (e) {
      afficherErreur('Modification impossible', e.message);
    } finally {
      setEnvoi(false);
    }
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

        {tache ? (
          <>
            <View style={[styles.card, tache.terminee && styles.completedCard]}>
              <Text style={styles.title}>{tache.titre}</Text>
              <Text style={styles.info}>Identifiant : {tache.id}</Text>
              {tache.description ? (
                <Text style={styles.description}>{tache.description}</Text>
              ) : null}
              <Text style={styles.category}>Catégorie : {tache.categorie ?? 'Aucune'}</Text>
              <Text style={styles.status}>
                {tache.terminee ? 'Tâche terminée' : 'Tâche à faire'}
              </Text>
            </View>

            <Pressable
              accessibilityLabel={
                tache.terminee ? 'Marquer la tâche comme à faire' : 'Marquer la tâche comme terminée'
              }
              accessibilityRole="button"
              accessibilityState={{ busy: envoi }}
              disabled={envoi}
              onPress={basculerTerminee}
              style={({ pressed }) => [
                styles.toggleButton,
                tache.terminee && styles.toggleButtonSecondaire,
                envoi && styles.disabledButton,
                pressed && stylesCommuns.pressed,
              ]}>
              {envoi ? (
                <ActivityIndicator color={tache.terminee ? COULEURS.primaire : '#FFFFFF'} />
              ) : (
                <Text
                  style={[
                    styles.toggleButtonText,
                    tache.terminee && styles.toggleButtonTextSecondaire,
                  ]}>
                  {tache.terminee ? 'Remettre à faire' : 'Marquer terminée'}
                </Text>
              )}
            </Pressable>
          </>
        ) : (
          <Text style={styles.info}>Tâche introuvable.</Text>
        )}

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
  completedCard: {
    borderColor: COULEURS.accent,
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
  description: {
    color: COULEURS.texte,
    fontSize: 15,
    lineHeight: 21,
    marginTop: 16,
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
  toggleButton: {
    alignItems: 'center',
    backgroundColor: COULEURS.primaire,
    borderColor: COULEURS.primaire,
    borderRadius: 12,
    borderWidth: 1,
    justifyContent: 'center',
    marginTop: 24,
    minHeight: 52,
  },
  toggleButtonSecondaire: {
    backgroundColor: '#FFFFFF',
  },
  disabledButton: {
    opacity: 0.45,
  },
  toggleButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  toggleButtonTextSecondaire: {
    color: COULEURS.primaire,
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
