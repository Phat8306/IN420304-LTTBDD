import { NavigationContainer } from '@react-navigation/native';
import { FavoritesProvider } from './FavoritesContext';
import AppNavigator from './appNavigator';

export default function App() {
  return (
    <FavoritesProvider>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </FavoritesProvider>
  );
}
