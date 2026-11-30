import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { COULEURS } from '../styles/couleurs';
import { stylesCommuns } from '../styles/communs';

export default function AjouterScreen({ navigation }) {
  const [titre, setTitre] = useState('');
  const [categorie, setCategorie] = useState('');

  function ajouterTache() {
    const titreNettoye = titre.trim();

    if (!titreNettoye) {
      return;
    }

    // Retour à l'accueil en transmettant la nouvelle tâche via les params.
    navigation.popTo('Accueil', {
      nouvelleTache: {
        id: Date.now().toString(),
        titre: titreNettoye,
        categorie: categorie.trim() || 'Autre',
        terminee: false,
      },
    });
  }

  return (
    <SafeAreaView edges={['top']} style={stylesCommuns.safeArea}>
      <View style={styles.container}>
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
            onChangeText={setTitre}
            placeholder="Ex. Préparer la soutenance"
            placeholderTextColor={COULEURS.muted}
            style={styles.input}
            value={titre}
          />

          <Text style={styles.label}>Catégorie</Text>
          <TextInput
            onChangeText={setCategorie}
            placeholder="Ex. Dev, Design, QA..."
            placeholderTextColor={COULEURS.muted}
            style={styles.input}
            value={categorie}
          />

          <Pressable
            accessibilityLabel="Ajouter la tâche"
            accessibilityRole="button"
            disabled={!titre.trim()}
            onPress={ajouterTache}
            style={({ pressed }) => [
              styles.saveButton,
              !titre.trim() && styles.disabledButton,
              pressed && stylesCommuns.pressed,
            ]}>
            <Text style={styles.saveButtonText}>Ajouter la tâche</Text>
          </Pressable>
        </View>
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
  saveButton: {
    alignItems: 'center',
    backgroundColor: COULEURS.primaire,
    borderRadius: 12,
    marginTop: 12,
    paddingVertical: 15,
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