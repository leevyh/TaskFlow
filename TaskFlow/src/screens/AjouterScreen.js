import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { creerTache, getCategories } from '../services/api';
import { COULEURS } from '../styles/couleurs';
import { stylesCommuns } from '../styles/communs';
import { afficherErreur } from '../utils/afficherErreur';

export default function AjouterScreen({ navigation }) {
  const [titre, setTitre] = useState('');
  const [description, setDescription] = useState('');
  const [categorieId, setCategorieId] = useState(null); // null = sans catégorie
  const [categories, setCategories] = useState([]);
  const [categoriesIndisponibles, setCategoriesIndisponibles] = useState(false);
  const [envoi, setEnvoi] = useState(false);

  // Charge les catégories de la base une fois, à l'ouverture de l'écran.
  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch(() => setCategoriesIndisponibles(true));
  }, []);

  const titreNettoye = titre.trim();
  const peutEnvoyer = titreNettoye !== '' && !envoi;

  // Envoie la tâche à l'API ; en cas de succès, retour à l'accueil (qui recharge la liste).
  async function ajouterTache() {
    if (!peutEnvoyer) {
      return;
    }

    setEnvoi(true);
    try {
      await creerTache({
        titre: titreNettoye,
        description: description.trim() || null,
        categorie_id: categorieId,
      });
      navigation.goBack();
    } catch (e) {
      afficherErreur("Impossible d'ajouter la tâche", e.message);
      setEnvoi(false);
    }
  }

  return (
    <SafeAreaView edges={['top']} style={stylesCommuns.safeArea}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Pressable
          accessibilityLabel="Retour à l'accueil"
          accessibilityRole="button"
          onPress={() => navigation.goBack()}
          style={({ pressed }) => [styles.backButton, pressed && stylesCommuns.pressed]}>
          <Text style={styles.backButtonText}>‹</Text>
          <Text style={styles.backLabel}>Accueil</Text>
        </Pressable>

        <Text style={styles.title}>Nouvelle tâche</Text>
        <Text style={stylesCommuns.subtitle}>Créez une nouvelle tâche.</Text>

        <View style={styles.form}>
          <Text style={styles.label}>Titre</Text>
          <TextInput
            autoFocus
            editable={!envoi}
            maxLength={200}
            onChangeText={setTitre}
            placeholder="Ex. Préparer la soutenance"
            placeholderTextColor={COULEURS.muted}
            style={styles.input}
            value={titre}
          />

          <Text style={styles.label}>Description (facultative)</Text>
          <TextInput
            editable={!envoi}
            multiline
            onChangeText={setDescription}
            placeholder="Ex. Slides et démonstration de l'application"
            placeholderTextColor={COULEURS.muted}
            style={[styles.input, styles.inputMultiligne]}
            value={description}
          />

          <Text style={styles.label}>Catégorie</Text>
          {categoriesIndisponibles ? (
            <Text style={styles.aide}>
              Catégories indisponibles : la tâche sera créée sans catégorie.
            </Text>
          ) : (
            <View style={styles.categories}>
              {categories.map((categorie) => {
                const selectionnee = categorie.id === categorieId;
                return (
                  <Pressable
                    accessibilityLabel={`Catégorie ${categorie.nom}`}
                    accessibilityRole="button"
                    accessibilityState={{ selected: selectionnee }}
                    disabled={envoi}
                    key={categorie.id}
                    // Un second appui sur la catégorie choisie la désélectionne.
                    onPress={() => setCategorieId(selectionnee ? null : categorie.id)}
                    style={({ pressed }) => [
                      styles.chip,
                      selectionnee && styles.chipSelectionnee,
                      pressed && stylesCommuns.pressed,
                    ]}>
                    <Text style={[styles.chipTexte, selectionnee && styles.chipTexteSelectionne]}>
                      {categorie.nom}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          )}

          <Pressable
            accessibilityLabel="Ajouter la tâche"
            accessibilityRole="button"
            accessibilityState={{ disabled: !peutEnvoyer, busy: envoi }}
            disabled={!peutEnvoyer}
            onPress={ajouterTache}
            style={({ pressed }) => [
              styles.saveButton,
              !peutEnvoyer && styles.disabledButton,
              pressed && stylesCommuns.pressed,
            ]}>
            {envoi ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.saveButtonText}>Ajouter la tâche</Text>
            )}
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  backButton: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    flexDirection: 'row',
    marginBottom: 32,
    paddingVertical: 4,
  },
  backButtonText: {
    color: COULEURS.primaire,
    fontSize: 32,
    lineHeight: 28,
    marginRight: 4,
  },
  backLabel: {
    color: COULEURS.primaire,
    fontSize: 15,
    fontWeight: '600',
  },
  title: {
    color: COULEURS.primaire,
    fontSize: 30,
    fontWeight: '700',
  },
  form: {
    marginTop: 32,
  },
  label: {
    color: COULEURS.texte,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 8,
  },
  input: {
    borderColor: COULEURS.bordure,
    borderRadius: 12,
    borderWidth: 1,
    color: COULEURS.texte,
    fontSize: 16,
    marginBottom: 20,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  inputMultiligne: {
    minHeight: 90,
    textAlignVertical: 'top',
  },
  aide: {
    color: COULEURS.muted,
    fontSize: 14,
    marginBottom: 20,
  },
  categories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20,
  },
  chip: {
    borderColor: COULEURS.bordure,
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  chipSelectionnee: {
    backgroundColor: COULEURS.accent,
    borderColor: COULEURS.accent,
  },
  chipTexte: {
    color: COULEURS.texte,
    fontSize: 14,
  },
  chipTexteSelectionne: {
    color: COULEURS.primaire,
    fontWeight: '700',
  },
  saveButton: {
    alignItems: 'center',
    backgroundColor: COULEURS.primaire,
    borderRadius: 12,
    marginTop: 12,
    minHeight: 52,
    justifyContent: 'center',
  },
  disabledButton: {
    opacity: 0.45,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
