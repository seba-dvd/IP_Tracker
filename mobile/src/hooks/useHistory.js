/* useHistory.js - cautarile recente, salvate in AsyncStorage ca sa ramana dupa repornire (D v2.3.0) */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { addQuery, parseHistory } from '../../../shared/history';

const KEY = 'geo-history';

// D v2.3.0: hook-ul cu lista de cautari recente: { items, add, clear }
export function useHistory() {
  const [items, setItems] = useState(null); // null = lista salvata nu a fost citita inca

  // D v2.3.0: la pornire citim lista salvata (AsyncStorage raspunde asincron, printr-un Promise)
  useEffect(() => {
    AsyncStorage.getItem(KEY).then((raw) => setItems(parseHistory(raw)));
  }, []);

  // D v2.3.0: dupa fiecare schimbare salvam lista, dar nu inainte de citire, ca sa nu o stergem pe cea veche
  useEffect(() => {
    if (items !== null) AsyncStorage.setItem(KEY, JSON.stringify(items));
  }, [items]);

  // D v2.3.0: add pune cautarea prima (addQuery din shared/history.js), clear goleste lista
  const add = (query) => setItems((prev) => addQuery(prev ?? [], query));
  const clear = () => setItems([]);

  return { items: items ?? [], add, clear };
}
