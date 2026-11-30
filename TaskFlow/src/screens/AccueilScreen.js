import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import TacheCard from '../components/TacheCard';
import { COULEURS } from '../styles/couleurs';
import { stylesCommuns } from '../styles/communs';

const TACHES_INITIALES = [
  { id: '1', titre: 'Créer la maquette', categorie: 'Design', terminee: true },
  { id: '2', titre: 'Installer Expo', categorie: 'Setup', terminee: true },
  { id: '3', titre: 'Composant TacheCard', categorie: 'Dev', terminee: true },
  { id: '4', titre: "Écran d'accueil", categorie: 'Dev', terminee: true },
  { id: '5', titre: 'Tester sur téléphone', categorie: 'QA', terminee: false },
];

export default function AccueilScreen({ navigation, route }) {
  const [taches, setTaches] = useState(TACHES_INITIALES);
  const nouvelleTache = route.params?.nouvelleTache;

  const [derniereTacheAjoutee, setDerniereTacheAjoutee] = useState(null);

  // Quand AjouterScreen revient avec une nouvelle tâche (route.params),
  // on l'ajoute une seule fois au state.
  if (nouvelleTache && nouvelleTache.id !== derniereTacheAjoutee) {
    setDerniereTacheAjoutee(nouvelleTache.id);
    setTaches((tachesActuelles) => [...tachesActuelles, nouvelleTache]);
  }

  const tacheTerminee = route.params?.tacheTerminee;
  const [derniereCleTerminee, setDerniereCleTerminee] = useState(null);

  // Quand DetailScreen revient avec "Marquer terminée", on passe la tâche
  // à terminee: true (une seule fois par demande, grâce à sa clé unique).
  if (tacheTerminee && tacheTerminee.cle !== derniereCleTerminee) {
    setDerniereCleTerminee(tacheTerminee.cle);
    setTaches((tachesActuelles) =>
      tachesActuelles.map((tache) =>
        tache.id === tacheTerminee.id ? { ...tache, terminee: true } : tache
      )
    );
  }

  // Bascule le champ "terminee" d'une tâche, sans muter le tableau.
  function basculerTache(id) {
    setTaches((tachesActuelles) =>
      tachesActuelles.map((tache) =>
        tache.id === id ? { ...tache, terminee: !tache.terminee } : tache
      )
    );
  }

  // Retire une tâche du state.
  function supprimerTache(id) {
    setTaches((tachesActuelles) =>
      tachesActuelles.filter((tache) => tache.id !== id)
    );
  }

  return (
    <SafeAreaView edges={['top']} style={stylesCommuns.safeArea}>
      <FlatList
        contentContainerStyle={styles.contentContainer}
        data={taches}
        keyExtractor={(tache) => tache.id}
        ListEmptyComponent={
          <Text style={styles.emptyMessage}>Aucune tâche, ajoutez-en une !</Text>
        }
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>TaskFlow</Text>
            <Text style={stylesCommuns.subtitle}>Vos tâches du moment.</Text>
          </View>
        }
        renderItem={({ item: tache }) => (
          <TacheCard
            categorie={tache.categorie}
            onPress={() =>
              navigation.navigate('Detail', {
                id: tache.id,
                titre: tache.titre,
                categorie: tache.categorie,
                terminee: tache.terminee,
              })
            }
            onRemove={() => supprimerTache(tache.id)}
            onToggle={() => basculerTache(tache.id)}
            terminee={tache.terminee}
            titre={tache.titre}
          />
        )}
        style={styles.scrollView}
      />

      <Pressable
        accessibilityLabel="Ajouter une tâche"
        accessibilityRole="button"
        onPress={() => navigation.navigate('Ajouter')}
        style={({ pressed }) => [styles.addButton, pressed && stylesCommuns.pressed]}>
        <Text style={styles.addButtonText}>+</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 110,
    padding: 20,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    color: COULEURS.primaire,
    fontSize: 32,
    fontWeight: '700',
  },
  emptyMessage: {
    color: COULEURS.muted,
    fontSize: 16,
    paddingVertical: 32,
    textAlign: 'center',
  },
  addButton: {
    alignItems: 'center',
    backgroundColor: COULEURS.primaire,
    borderRadius: 32,
    bottom: 20,
    elevation: 5,
    height: 64,
    justifyContent: 'center',
    position: 'absolute',
    right: 20,
    shadowColor: '#20202A',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    width: 64,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: '300',
    lineHeight: 40,
  },
});