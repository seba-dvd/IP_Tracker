/* ThemeContext.js - tema aplicatiei: urmeaza telefonul pana cand utilizatorul alege una
   M v2.0.0 (schelet), M v2.1.0 (butonul de tema si salvarea alegerii in AsyncStorage) */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';
import { colors } from './theme';

const KEY = 'geo-theme';
// M v2.0.0: contextul prin care toate componentele primesc culorile temei
const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  // M v2.1.0: tema telefonului si tema aleasa de utilizator
  const system = useColorScheme(); // tema telefonului: 'light' sau 'dark'
  const [choice, setChoice] = useState(null); // tema aleasa de utilizator; null = cea a telefonului

  // M v2.1.0: la pornire citim alegerea salvata (AsyncStorage raspunde asincron, printr-un Promise)
  useEffect(() => {
    AsyncStorage.getItem(KEY).then((saved) => {
      if (saved === 'light' || saved === 'dark') setChoice(saved);
    });
  }, []);

  // M v2.1.0: alegerea utilizatorului, iar daca nu exista, tema telefonului
  const scheme = choice ?? (system === 'dark' ? 'dark' : 'light');

  // M v2.1.0: comuta tema si salveaza alegerea in AsyncStorage
  function toggleTheme() {
    const next = scheme === 'dark' ? 'light' : 'dark';
    setChoice(next);
    AsyncStorage.setItem(KEY, next);
  }

  // M v2.1.0: ce primeste fiecare componenta prin useTheme(): culorile, isDark si toggleTheme
  const value = { colors: colors[scheme], isDark: scheme === 'dark', toggleTheme };
  return <ThemeContext value={value}>{children}</ThemeContext>;
}

// M v2.0.0: in componente: const { colors, isDark, toggleTheme } = useTheme();
export function useTheme() {
  return useContext(ThemeContext);
}
