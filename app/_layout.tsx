import { useEffect, useState, useContext } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { Slot, useRouter, useSegments, useRootNavigationState } from 'expo-router';
import { ThemeProvider } from '../src/context/ThemeContext';
import { AuthProvider, AuthContext } from '../src/context/AuthContext';
import { storage } from '../src/utils/storage';

function AuthGate() {
  const auth = useContext(AuthContext)!;
  const router = useRouter();
  const segments = useSegments();
  const navState = useRootNavigationState();
  const [booting, setBooting] = useState(true);

  // Restore persisted session on first mount
  useEffect(() => {
    (async () => {
      try {
        const token = await storage.getToken();
        const userData = await storage.getUserData();
        if (token && userData) {
          // Set both together via login-compatible setters
          // Use setToken then setUser — AuthContext now batches these into one render
          auth.setToken(token);
          auth.setUser(userData);
        }
      } catch (e) {
        console.error('Session restore:', e);
      } finally {
        setBooting(false);
      }
    })();
  }, []);

  // Guard — only runs when navigator is ready AND session restore is done
  useEffect(() => {
    if (booting) return;
    if (!navState?.key) return; // navigator not mounted yet — wait

    const segment = segments[0] as string | undefined;
    const inAuth = segment === '(auth)';
    const inApp  = segment === '(app)';

    if (auth.isAuthenticated && !inApp) {
      router.replace('/(app)');
    } else if (!auth.isAuthenticated && !inAuth) {
      router.replace('/(auth)/login');
    }
  }, [auth.isAuthenticated, booting, navState?.key, segments]);

  if (booting) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0D1117' }}>
        <ActivityIndicator size="large" color="#3B82F6" />
      </View>
    );
  }

  return <Slot />;
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AuthGate />
      </AuthProvider>
    </ThemeProvider>
  );
}
