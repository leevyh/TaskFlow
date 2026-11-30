import { Pressable, StyleSheet, Text, View } from 'react-native';
import { COULEURS } from '../styles/couleurs';
import { stylesCommuns } from '../styles/communs';

export default function TacheCard({
  titre,
  categorie,
  terminee,
  onToggle,
  onRemove,
  onPress,
}) {
  const statusLabel = terminee ? 'Terminé' : 'À faire';

  // Les trois zones cliquables sont côte à côte (et non imbriquées) :
  // sur le web, un Pressable "button" devient une balise <button>,
  // et un <button> ne peut pas contenir un autre <button>.
  return (
    <View style={[styles.card, terminee && styles.completedCard]}>
      <View style={styles.topRow}>
        <Pressable
          accessibilityLabel={`Voir le détail de la tâche : ${titre}`}
          accessibilityRole="button"
          onPress={onPress}
          style={({ pressed }) => [styles.detailZone, pressed && stylesCommuns.pressed]}>
          <Text style={[styles.title, terminee && styles.completedTitle]}>{titre}</Text>
          {categorie ? (
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>{categorie}</Text>
            </View>
          ) : null}
        </Pressable>

        <Pressable
          accessibilityLabel={`Supprimer la tâche : ${titre}`}
          accessibilityRole="button"
          onPress={onRemove}
          style={({ pressed }) => [styles.remove, pressed && stylesCommuns.pressed]}>
          <Text style={styles.removeText}>×</Text>
        </Pressable>
      </View>

      <Pressable
        accessibilityLabel={`${terminee ? 'Marquer comme à faire' : 'Marquer comme terminé'} : ${titre}`}
        accessibilityRole="button"
        onPress={onToggle}
        style={({ pressed }) => [styles.status, pressed && stylesCommuns.pressed]}>
        <Text style={[styles.statusIndicator, terminee && styles.completedIndicator]}>
          {terminee ? '✓' : ''}
        </Text>
        <Text style={[styles.statusText, terminee && styles.completedStatusText]}>
          {statusLabel}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderColor: COULEURS.bordure,
    borderRadius: 12,
    borderWidth: 1,
    elevation: 2,
    marginBottom: 12,
    padding: 16,
    shadowColor: '#20202A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 5,
  },
  completedCard: {
    borderColor: COULEURS.accent,
  },
  topRow: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  detailZone: {
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
  },
  title: {
    color: COULEURS.texte,
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
  },
  completedTitle: {
    color: COULEURS.muted,
    textDecorationLine: 'line-through',
  },
  categoryBadge: {
    backgroundColor: COULEURS.accent,
    borderRadius: 12,
    marginLeft: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  categoryText: {
    color: COULEURS.primaire,
    fontSize: 12,
    fontWeight: '600',
  },
  status: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    flexDirection: 'row',
    marginTop: 8,
    paddingVertical: 2,
  },
  statusIndicator: {
    alignItems: 'center',
    backgroundColor: COULEURS.muted,
    borderRadius: 9,
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
    height: 18,
    lineHeight: 18,
    textAlign: 'center',
    width: 18,
  },
  completedIndicator: {
    backgroundColor: COULEURS.validate,
  },
  statusText: {
    color: COULEURS.muted,
    fontSize: 11,
    marginLeft: 5,
  },
  completedStatusText: {
    color: COULEURS.primaire,
  },
  remove: {
    alignItems: 'center',
    height: 20,
    justifyContent: 'center',
    marginLeft: 12,
    width: 20,
  },
  removeText: {
    color: COULEURS.danger,
    fontSize: 17,
    fontWeight: '700',
    lineHeight: 19,
  },
});
