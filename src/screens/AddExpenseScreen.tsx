import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useTheme } from '../hooks';
import { Button, Input, Card, ScreenContainer } from '../components';
import { expenseService } from '../services';
import { EXPENSE_CATEGORIES } from '../constants/theme';

interface AddExpenseScreenProps {
  onExpenseAdded?: () => void;
  onNavigateBack?: () => void;
}

export const AddExpenseScreen: React.FC<AddExpenseScreenProps> = ({
  onExpenseAdded,
  onNavigateBack,
}) => {
  const { theme } = useTheme();
  const [category, setCategory] = useState('Fuel');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [expenseDate, setExpenseDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleDateChange = (event: any, selectedDate?: Date) => {
    if (selectedDate) {
      setExpenseDate(selectedDate);
    }
    setShowDatePicker(false);
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!amount || parseFloat(amount) <= 0) {
      newErrors.amount = 'Please enter a valid amount';
    }
    if (!description.trim()) {
      newErrors.description = 'Please enter a description';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddExpense = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      const response = await expenseService.addExpense({
        category,
        amount: parseFloat(amount),
        description,
        expense_date: expenseDate.toISOString().split('T')[0],
      });

      if (response.success) {
        Alert.alert('Success', 'Expense added successfully!');
        // Reset form
        setAmount('');
        setDescription('');
        setCategory('Fuel');
        setExpenseDate(new Date());
        
        if (onExpenseAdded) {
          onExpenseAdded();
        }
      } else {
        Alert.alert('Error', response.message || 'Failed to add expense');
      }
    } catch (error) {
      Alert.alert('Error', error instanceof Error ? error.message : 'Failed to add expense');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenContainer scrollable>
      <View style={styles.container}>
        <Text style={[styles.title, { color: theme.text }]}>Add Expense</Text>

        {/* Category Selection */}
        <View style={styles.section}>
          <Text style={[styles.label, { color: theme.text }]}>Category</Text>
          <View style={styles.categoryGrid}>
            {EXPENSE_CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat.value}
                style={[
                  styles.categoryButton,
                  {
                    backgroundColor:
                      category === cat.value
                        ? theme.primary
                        : theme.surface,
                    borderColor:
                      category === cat.value ? theme.primary : theme.border,
                  },
                ]}
                onPress={() => setCategory(cat.value)}
              >
                <Text style={styles.categoryIcon}>{cat.icon}</Text>
                <Text
                  style={[
                    styles.categoryLabel,
                    {
                      color:
                        category === cat.value ? '#fff' : theme.text,
                    },
                  ]}
                >
                  {cat.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Amount Input */}
        <Input
          label="Amount ($)"
          placeholder="0.00"
          value={amount}
          onChangeText={setAmount}
          keyboardType="decimal-pad"
          error={errors.amount}
        />

        {/* Description Input */}
        <Input
          label="Description"
          placeholder="What was this expense for?"
          value={description}
          onChangeText={setDescription}
          error={errors.description}
          multiline
          numberOfLines={4}
        />

        {/* Date Picker */}
        <View style={styles.section}>
          <Text style={[styles.label, { color: theme.text }]}>Date</Text>
          <TouchableOpacity
            style={[
              styles.dateButton,
              {
                backgroundColor: theme.surface,
                borderColor: theme.border,
              },
            ]}
            onPress={() => setShowDatePicker(true)}
          >
            <Text style={[styles.dateText, { color: theme.text }]}>
              {expenseDate.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </Text>
            <Text style={{ fontSize: 18 }}>📅</Text>
          </TouchableOpacity>
        </View>

        {showDatePicker && (
          <DateTimePicker
            value={expenseDate}
            mode="date"
            display="spinner"
            onChange={handleDateChange}
          />
        )}

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          <Button
            title="Cancel"
            onPress={onNavigateBack || (() => {})}
            variant="secondary"
            style={styles.button}
          />
          <Button
            title={loading ? 'Adding...' : 'Add Expense'}
            onPress={handleAddExpense}
            loading={loading}
            disabled={loading}
            style={styles.button}
          />
        </View>
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  section: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 12,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 8,
  },
  categoryButton: {
    width: '30%',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1.5,
  },
  categoryIcon: {
    fontSize: 24,
    marginBottom: 4,
  },
  categoryLabel: {
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
  },
  dateButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  dateText: {
    fontSize: 16,
    fontWeight: '500',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
    marginBottom: 20,
  },
  button: {
    flex: 1,
  },
});
