import { NavigationContainer } from '@react-navigation/native';
import { BookingsProvider } from './BookingsContext';
import { FavoritesProvider } from './FavoritesContext';
import AppNavigator from './appNavigator';

export default function App() {
  return (
    <FavoritesProvider>
      <BookingsProvider>
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
      </BookingsProvider>
    </FavoritesProvider>
  );
}
