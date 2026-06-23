import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useTheme } from '../hooks';
import { Button, Card, Input, ScreenContainer } from '../components';
import { expenseService } from '../services';
import { formatDate, formatCurrency } from '../utils/formatters';
import { Expense } from '../types';

interface ExpenseDetailScreenProps {
  expenseId?: number;
  onNavigateBack?: () => void;
  onExpenseDeleted?: () => void;
}

export const ExpenseDetailScreen: React.FC<ExpenseDetailScreenProps> = ({
  expenseId,
  onNavigateBack,
  onExpenseDeleted,
}) => {
  const { theme } = useTheme();
  const [expense, setExpense] = useState<Expense | null>(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState<any>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    loadExpense();
  }, [expenseId]);

  const loadExpense = async () => {
    if (!expenseId) return;
    try {
      setLoading(true);
      const response = await expenseService.getExpenses({ id: expenseId });
      if (response.success && response.data) {
        const data = Array.isArray(response.data)
          ? response.data[0]
          : response.data;
        setExpense(data);
        setEditData(data);
      }
    } catch (error) {
      console.error('Error loading expense:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async () => {
    if (!expense || !editData) return;

    try {
      const response = await expenseService.updateExpense(expense.id, {
        category: editData.category,
        amount: editData.amount,
        description: editData.description,
        expense_date: editData.expense_date,
      });

      if (response.success) {
        Alert.alert('Success', 'Expense updated successfully');
        setExpense(editData);
        setIsEditing(false);
      } else {
        Alert.alert('Error', response.message || 'Failed to update expense');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to update expense');
    }
  };

  const handleDelete = () => {
    if (!expense) return;

    Alert.alert(
      'Delete Expense',
      'Are you sure you want to delete this expense?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              setDeleting(true);
              const response = await expenseService.deleteExpense(expense.id);
              if (response.success) {
                Alert.alert('Success', 'Expense deleted successfully');
                if (onExpenseDeleted) {
                  onExpenseDeleted();
                }
              } else {
                Alert.alert('Error', 'Failed to delete expense');
              }
            } catch (error) {
              Alert.alert('Error', 'Failed to delete expense');
            } finally {
              setDeleting(false);
            }
          },
        },
      ]
    );
  };

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <ActivityIndicator size="large" color={theme.primary} />
      </View>
    );
  }

  if (!expense) {
    return (
      <ScreenContainer scrollable>
        <View style={styles.emptyState}>
          <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
            Expense not found
          </Text>
          <Button
            title="Go Back"
            onPress={onNavigateBack || (() => {})}
            style={styles.button}
          />
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer scrollable>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}>Expense Details</Text>
      </View>

      {isEditing ? (
        <View style={styles.form}>
          <Input
            label="Category"
            value={editData?.category}
            onChangeText={(text) =>
              setEditData({ ...editData, category: text })
            }
          />
          <Input
            label="Amount"
            value={editData?.amount?.toString()}
            onChangeText={(text) =>
              setEditData({
                ...editData,
                amount: parseFloat(text) || 0,
              })
            }
            keyboardType="decimal-pad"
          />
          <Input
            label="Description"
            value={editData?.description}
            onChangeText={(text) =>
              setEditData({ ...editData, description: text })
            }
            multiline
            numberOfLines={4}
          />
          <Input
            label="Date"
            value={editData?.expense_date}
            onChangeText={(text) =>
              setEditData({ ...editData, expense_date: text })
            }
          />

          <View style={styles.buttonGroup}>
            <Button
              title="Cancel"
              onPress={() => setIsEditing(false)}
              variant="secondary"
              style={styles.button}
            />
            <Button
              title="Save"
              onPress={handleUpdate}
              style={styles.button}
            />
          </View>
        </View>
      ) : (
        <View>
          <Card>
            <View style={styles.detailRow}>
              <Text style={[styles.label, { color: theme.textSecondary }]}>
                Category
              </Text>
              <Text style={[styles.value, { color: theme.text }]}>
                {expense.category}
              </Text>
            </View>
          </Card>

          <Card>
            <View style={styles.detailRow}>
              <Text style={[styles.label, { color: theme.textSecondary }]}>
                Amount
              </Text>
              <Text style={[styles.value, { color: theme.primary }]}>
                {formatCurrency(expense.amount)}
              </Text>
            </View>
          </Card>

          <Card>
            <View style={styles.detailRow}>
              <Text style={[styles.label, { color: theme.textSecondary }]}>
                Description
              </Text>
              <Text style={[styles.value, { color: theme.text }]}>
                {expense.description}
              </Text>
            </View>
          </Card>

          <Card>
            <View style={styles.detailRow}>
              <Text style={[styles.label, { color: theme.textSecondary }]}>
                Date
              </Text>
              <Text style={[styles.value, { color: theme.text }]}>
                {formatDate(expense.expense_date)}
              </Text>
            </View>
          </Card>

          <Card>
            <View style={styles.detailRow}>
              <Text style={[styles.label, { color: theme.textSecondary }]}>
                Created
              </Text>
              <Text style={[styles.value, { color: theme.text }]}>
                {formatDate(expense.created_at)}
              </Text>
            </View>
          </Card>

          <View style={styles.buttonGroup}>
            <Button
              title="Edit"
              onPress={() => setIsEditing(true)}
              style={styles.button}
            />
            <Button
              title="Delete"
              onPress={handleDelete}
              loading={deleting}
              disabled={deleting}
              variant="danger"
              style={styles.button}
            />
          </View>

          <Button
            title="Go Back"
            onPress={onNavigateBack || (() => {})}
            variant="secondary"
            style={styles.backButton}
          />
        </View>
      )}
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    paddingVertical: 12,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  form: {
    gap: 16,
  },
  detailRow: {
    marginBottom: 12,
  },
  label: {
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 4,
  },
  value: {
    fontSize: 16,
    fontWeight: '600',
  },
  emptyState: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    marginBottom: 20,
  },
  buttonGroup: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
  },
  button: {
    flex: 1,
  },
  backButton: {
    marginTop: 20,
  },
});
