/* Panel.js - cardul aplicatiei: colturi de 16px, bordura fina si umbra moale (D v2.3.0)
   variant="primary" = card plin teal (pentru rezultat); flush = fara padding (pentru harta). */
import { StyleSheet, View } from 'react-native';
import { radius, space } from '../theme';
import { useTheme } from '../ThemeContext';

export default function Panel({ children, variant = 'default', flush = false }) {
  const { colors } = useTheme();
  // D v2.3.0: cardul plin teal (variant="primary") sau cardul obisnuit (colors.panel)
  const background = variant === 'primary' ? colors.primary : colors.panel;
  const border = variant === 'primary' ? colors.primary : colors.border;

  return (
    <View
      style={[
        styles.panel,
        { backgroundColor: background, borderColor: border, boxShadow: colors.shadow },
        flush && styles.flush,
      ]}
    >
      {children}
    </View>
  );
}

// D v2.3.0: colturi de 16px, bordura fina si padding de 16px; flush = fara padding
const styles = StyleSheet.create({
  panel: { borderWidth: 1, borderRadius: radius.panel, padding: space.panel },
  flush: { padding: 0, overflow: 'hidden' }, // harta umple cardul, iar colturile o taie
});
