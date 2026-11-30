import { StyleSheet } from 'react-native';

import { COULEURS } from './couleurs';

export const stylesCommuns = StyleSheet.create({
  safeArea: {
    backgroundColor: COULEURS.fond,
    flex: 1,
  },
  pressed: {
    opacity: 0.7,
  },
  subtitle: {
    color: COULEURS.muted,
    fontSize: 16,
    marginTop: 8,
  },
});
