import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import TacheCard from '../components/TacheCard';
import { getTaches, modifierTache, supprimerTache } from '../services/api';
import { COULEURS } from '../styles/couleurs';
import { stylesCommuns } from '../styles/communs';
import { afficherErreur } from '../utils/afficherErreur';

function EnTete() {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>TaskFlow</Text>
      <Text style={stylesCommuns.subtitle}>Vos tâches du moment.</Text>
    </View>
  );
}

export default function AccueilScreen({ navigation }) {
  const [taches, setTaches] = useState([]);
  const [chargement, setChargement] = useState(true); // premier chargement
  const [rafraichissement, setRafraichissement] = useState(false); // tirer pour rafraîchir
  const [erreur, setErreur] = useState(null);

  // Récupère les tâches depuis l'API et met à jour l'un des trois états.
  const chargerTaches = useCallback(async () => {
    try {
      const donnees = await getTaches();
      setTaches(donnees);
      setErreur(null);
    } catch (e) {
      setErreur(e.message);
    } finally {
      setChargement(false);
      setRafraichissement(false);
    }
  }, []);

  // Recharge la liste à chaque fois que l'écran redevient visible
  // (au lancement, et au retour depuis Ajouter ou Détail).
  useFocusEffect(
    useCallback(() => {
      chargerTaches();
    }, [chargerTaches])
  );

  function reessayer() {
    setChargement(true);
    chargerTaches();
  }

  function rafraichir() {
    setRafraichissement(true);
    chargerTaches();
  }

  // Supprime la tâche dans la base, puis recharge la liste.
  async function gererSuppression(id) {
    try {
      await supprimerTache(id);
      await chargerTaches();
    } catch (e) {
      afficherErreur('Suppression impossible', e.message);
    }
  }

  // Bascule terminée / à faire dans la base, puis remplace la tâche par celle renvoyée par l'API.
  async function gererBascule(tache) {
    try {
      const tacheAJour = await modifierTache(tache.id, { terminee: !tache.terminee });
      setTaches((tachesActuelles) =>
        tachesActuelles.map((t) => (t.id === tacheAJour.id ? tacheAJour : t))
      );
    } catch (e) {
      afficherErreur('Modification impossible', e.message);
    }
  }

  // État 1 : chargement
  if (chargement) {
    return (
      <SafeAreaView edges={['top']} style={stylesCommuns.safeArea}>
        <View style={styles.enTeteSeul}>
          <EnTete />
        </View>
        <View style={styles.centre}>
          <ActivityIndicator color={COULEURS.primaire} size="large" />
          <Text style={styles.message}>Chargement des tâches…</Text>
        </View>
      </SafeAreaView>
    );
  }

  // État 2 : erreur
  if (erreur) {
    return (
      <SafeAreaView edges={['top']} style={stylesCommuns.safeArea}>
        <View style={styles.enTeteSeul}>
          <EnTete />
        </View>
        <View style={styles.centre}>
          <Text style={styles.erreurTitre}>Oups, une erreur est survenue</Text>
          <Text style={styles.message}>{erreur}</Text>
          <Pressable
            accessibilityLabel="Réessayer de charger les tâches"
            accessibilityRole="button"
            onPress={reessayer}
            style={({ pressed }) => [styles.retryButton, pressed && stylesCommuns.pressed]}>
            <Text style={styles.retryButtonText}>Réessayer</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  // État 3 : succès
  return (
    <SafeAreaView edges={['top']} style={stylesCommuns.safeArea}>
      <FlatList
        contentContainerStyle={styles.contentContainer}
        data={taches}
        keyExtractor={(tache) => String(tache.id)}
        ListEmptyComponent={
          <Text style={styles.emptyMessage}>Aucune tâche, ajoutez-en une !</Text>
        }
        ListHeaderComponent={<EnTete />}
        onRefresh={rafraichir}
        refreshing={rafraichissement}
        renderItem={({ item: tache }) => (
          <TacheCard
            categorie={tache.categorie}
            onPress={() => navigation.navigate('Detail', { tache })}
            onRemove={() => gererSuppression(tache.id)}
            onToggle={() => gererBascule(tache)}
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
  enTeteSeul: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    color: COULEURS.primaire,
    fontSize: 32,
    fontWeight: '700',
  },
  centre: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    paddingBottom: 110,
    paddingHorizontal: 32,
  },
  message: {
    color: COULEURS.muted,
    fontSize: 15,
    marginTop: 12,
    textAlign: 'center',
  },
  erreurTitre: {
    color: COULEURS.danger,
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: COULEURS.primaire,
    borderRadius: 12,
    marginTop: 20,
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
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
