import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { stylesCommuns } from "../styles/communs";
import { COULEURS } from "../styles/couleurs";

// À personnaliser avec vos informations.
const PROFIL = {
  nom: "Britney Spears",
  formation: "M2 — MyDigitalSchool",
  module: "Application mobile et connectée",
};

export default function ProfilScreen() {
  const initiales = PROFIL.nom
    .split(" ")
    .map((mot) => mot[0])
    .join("")
    .toUpperCase();

  return (
    <SafeAreaView edges={["top"]} style={stylesCommuns.safeArea}>
      <View style={styles.container}>
        <Text style={styles.heading}>Profil</Text>

        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initiales}</Text>
        </View>

        <Text style={styles.nom}>{PROFIL.nom}</Text>

        <View style={styles.card}>
          <Text style={styles.label}>Formation</Text>
          <Text style={styles.valeur}>{PROFIL.formation}</Text>

          <Text style={[styles.label, styles.espace]}>Module</Text>
          <Text style={styles.valeur}>{PROFIL.module}</Text>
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
  heading: {
    color: COULEURS.primaire,
    fontSize: 32,
    fontWeight: "700",
    marginBottom: 32,
  },
  avatar: {
    alignItems: "center",
    alignSelf: "center",
    backgroundColor: COULEURS.accent,
    borderRadius: 48,
    height: 96,
    justifyContent: "center",
    width: 96,
  },
  avatarText: {
    color: COULEURS.primaire,
    fontSize: 32,
    fontWeight: "700",
  },
  nom: {
    color: COULEURS.texte,
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 32,
    marginTop: 16,
    textAlign: "center",
  },
  card: {
    borderColor: COULEURS.bordure,
    borderRadius: 12,
    borderWidth: 1,
    padding: 20,
  },
  label: {
    color: COULEURS.muted,
    fontSize: 13,
    fontWeight: "600",
  },
  valeur: {
    color: COULEURS.texte,
    fontSize: 16,
    marginTop: 4,
  },
  espace: {
    marginTop: 16,
  },
});
