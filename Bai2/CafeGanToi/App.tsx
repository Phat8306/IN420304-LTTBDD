import { NavigationContainer } from '@react-navigation/native';
import { BookingsProvider } from './BookingsContext';
import { FavoritesProvider } from './FavoritesContext';
import { ToastProvider } from './ToastContext';
import AppNavigator from './appNavigator';

export default function App() {
  return (
    <FavoritesProvider>
      <BookingsProvider>
        <ToastProvider>
          <NavigationContainer>
            <AppNavigator />
          </NavigationContainer>
        </ToastProvider>
      </BookingsProvider>
    </FavoritesProvider>
  );
}
