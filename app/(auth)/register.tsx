import { LoginScreen } from '../../src/screens/LoginScreen';

// Register tab is inside the unified LoginScreen — just render the same component.
export default function RegisterRoute() {
  return <LoginScreen />;
}
