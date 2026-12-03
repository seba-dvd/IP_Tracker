/* App.js - ecranul aplicatiei mobile: starea cautarii, istoricul si ordinea sectiunilor
   M v2.0.0 (structura); D v2.3.0 (zona sigura, bara de stare, cardurile si spatiile)
   Ordinea din specificatie: antet, cautare, rezumat, harta, detalii, cautari recente. */
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useGeoSearch } from '../shared/useGeoSearch';
import DetailsPanel from './src/components/DetailsPanel';
import Header from './src/components/Header';
import MapPanel from './src/components/MapPanel';
import Panel from './src/components/Panel';
import RecentSearches from './src/components/RecentSearches';
import ResultSummary from './src/components/ResultSummary';
import SearchBar from './src/components/SearchBar';
import { useHistory } from './src/hooks/useHistory';
import { radius, space } from './src/theme';
import { ThemeProvider, useTheme } from './src/ThemeContext';

// M v2.0.0: radacina aplicatiei, cu tema pentru tot ecranul; D v2.3.0: SafeAreaProvider (zona sigura)
export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <Screen />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

// M v2.0.0: ecranul: starea cautarii, istoricul si ordinea sectiunilor
function Screen() {
  const { colors, isDark } = useTheme();
  const { result, error, loading, search } = useGeoSearch();
  const history = useHistory();
  const [text, setText] = useState(''); // textul din bara de cautare

  // M v2.0.0: cauta textul dat; daca reuseste, il pune primul in istoric
  async function runSearch(query) {
    setText(query);
    const ok = await search(query);
    if (ok && query.trim()) history.add(query.trim());
  }

  // D v2.3.0: zona sigura, bara de stare si cardurile (Panel); ordinea sectiunilor este cea din schelet (M v2.0.0)
  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: colors.bg }]}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {/* antetul si bara de cautare (M v2.1.0) */}
        <Header />
        <SearchBar value={text} onChange={setText} onSubmit={() => runSearch(text)} />
        {/* mesajul de eroare (stilul: D v2.3.0) */}
        {error ? (
          <Text style={[styles.error, { color: colors.danger, backgroundColor: colors.dangerBg }]}>{error}</Text>
        ) : null}
        {/* rezultatul, harta si detaliile (R v2.2.0), fiecare in cardul lui (Panel, D v2.3.0) */}
        <Panel variant="primary">
          <ResultSummary result={result} loading={loading} />
        </Panel>
        <Panel flush>
          <MapPanel result={result} loading={loading} />
        </Panel>
        <Panel>
          <DetailsPanel result={result} loading={loading} />
        </Panel>
        {/* cautarile recente (D v2.3.0) */}
        <Panel>
          <RecentSearches items={history.items} onSelect={runSearch} onClear={history.clear} />
        </Panel>
      </ScrollView>
    </SafeAreaView>
  );
}

// D v2.3.0: ecranul plin, marginile si spatiile de 16px, caseta de eroare
const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: space.page, gap: space.gap }, // margini si spatii de 16px
  error: { padding: 12, borderRadius: radius.control, overflow: 'hidden', fontWeight: '500' },
});
