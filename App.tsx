import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { HomeScreen } from './src/screens/HomeScreen';
import { AppStateProvider } from './src/context/AppStateContext';

export default function App() {
  return (
    <SafeAreaProvider>
      <AppStateProvider>
        <StatusBar style="dark" />
        <HomeScreen />
      </AppStateProvider>
    </SafeAreaProvider>
  );
}