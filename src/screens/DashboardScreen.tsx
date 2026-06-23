import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { useTheme } from '../hooks';
import { Button, StatCard, ExpenseItem } from '../components';
import { expenseService } from '../services';
import { formatCurrency, formatDate } from '../utils/formatters';
import { Expense } from '../types';

interface DashboardScreenProps {
  onNavigateToAddExpense?: () => void;
  onNavigateToHistory?: () => void;
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  onNavigateToAddExpense,
  onNavigateToHistory,
}) => {
  const { theme } = useTheme();
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadExpenses();
  }, []);

  const loadExpenses = async () => {
    try {
      setLoading(true);
      const response = await expenseService.getExpenses();
      if (response.success) {
        setExpenses(response.data || []);
      } else {
        setError('Failed to load expenses');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error loading expenses');
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = () => {
    const totalExpenses = expenses.reduce((sum, exp) => sum + Number(exp.amount), 0);
    const thisMonth = new Date().getMonth();
    const thisYear = new Date().getFullYear();
    
    const monthlyExpenses = expenses
      .filter((exp) => {
        const date = new Date(exp.expense_date);
        return date.getMonth() === thisMonth && date.getFullYear() === thisYear;
      })
      .reduce((sum, exp) => sum + Number(exp.amount), 0);

    const averageExpense = expenses.length > 0 ? totalExpenses / expenses.length : 0;

    return { totalExpenses, monthlyExpenses, averageExpense, expenseCount: expenses.length };
  };

  const stats = calculateStats();
  const recentExpenses = expenses.slice(0, 5);

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}>Dashboard</Text>
        <Button
          title="+ Add Expense"
          onPress={onNavigateToAddExpense || (() => {})}
          size="small"
          style={{ marginTop: 12 }}
        />
      </View>

      {/* Stats */}
      {loading ? (
        <ActivityIndicator size="large" color={theme.primary} style={styles.loader} />
      ) : (
        <>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.statsScroll}
          >
            <StatCard
              label="Total Expenses"
              value={formatCurrency(stats.totalExpenses)}
              icon="💰"
              color={theme.primary}
            />
            <StatCard
              label="This Month"
              value={formatCurrency(stats.monthlyExpenses)}
              icon="📅"
              color={theme.warning}
            />
            <StatCard
              label="Average"
              value={formatCurrency(stats.averageExpense)}
              icon="📊"
              color={theme.info}
            />
            <StatCard
              label="Expenses"
              value={stats.expenseCount.toString()}
              icon="📝"
              color={theme.success}
            />
          </ScrollView>

          {/* Recent Expenses */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: theme.text }]}>
                Recent Expenses
              </Text>
              <Button
                title="View All"
                onPress={onNavigateToHistory || (() => {})}
                size="small"
                variant="secondary"
              />
            </View>

            {recentExpenses.length > 0 ? (
              recentExpenses.map((expense) => (
                <ExpenseItem
                  key={expense.id}
                  category={expense.category}
                  amount={expense.amount}
                  description={expense.description}
                  date={formatDate(expense.expense_date)}
                  icon="🏍️"
                />
              ))
            ) : (
              <View style={styles.emptyState}>
                <Text style={[styles.emptyStateText, { color: theme.textSecondary }]}>
                  No expenses yet. Add one to get started!
                </Text>
              </View>
            )}
          </View>
        </>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  loader: {
    marginVertical: 40,
  },
  statsScroll: {
    marginVertical: 16,
  },
  section: {
    marginTop: 24,
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  emptyState: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyStateText: {
    fontSize: 14,
  },
});
