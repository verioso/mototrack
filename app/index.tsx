import { View } from 'react-native';

// This screen is never seen — the AuthGate in _layout.tsx
// redirects to /(auth)/login or /(app) before this renders.
export default function Index() {
  return <View style={{ flex: 1, backgroundColor: '#0D1117' }} />;
}
