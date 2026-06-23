import { useRouter } from 'expo-router';
import { DashboardScreen } from '../../src/screens/DashboardScreen';

export default function DashboardRoute() {
  const router = useRouter();
  return (
    <DashboardScreen
      onNavigateToAddExpense={() => router.push('/(app)/add')}
      onNavigateToHistory={() => router.push('/(app)/history')}
    />
  );
}
