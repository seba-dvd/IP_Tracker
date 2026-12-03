// M v2.0.0: punctul de intrare generat de create-expo-app; inregistreaza App ca ecranul aplicatiei
import { registerRootComponent } from 'expo';

import App from './App';

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
registerRootComponent(App);
