import { ProfileScreen } from '../../src/screens/ProfileScreen';

// ProfileScreen already calls logout() from useAuth internally.
// No need to pass onLogout — the auth guard in _layout.tsx handles the redirect.
export default function ProfileRoute() {
  return <ProfileScreen />;
}
