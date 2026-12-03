// Ham nay dang ky component goc cho ca Expo Go va ban native.
import { registerRootComponent } from 'expo';

// Import giao dien goc cua ung dung.
import App from './App';

// Expo tu dong goi AppRegistry va chuan bi moi truong chay phu hop.
registerRootComponent(App);
