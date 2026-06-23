import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  FlatList,
} from 'react-native';
import { useTheme } from '../hooks';
import { Input, ExpenseItem, ScreenContainer } from '../components';
import { expenseService } from '../services';
import { formatDate, formatCurrency } from '../utils/formatters';
import { EXPENSE_CATEGORIES } from '../constants/theme';
import { Expense } from '../types';

interface HistoryScreenProps {
  onExpenseSelected?: (expenseId: number) => void;
}

export const HistoryScreen: React.FC<HistoryScreenProps> = ({ onExpenseSelected }) => {
  const { theme } = useTheme();
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [filteredExpenses, setFilteredExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  useEffect(() => {
    loadExpenses();
  }, []);

  const loadExpenses = async () => {
    try {
      setLoading(true);
      const response = await expenseService.getExpenses();
      if (response.success) {
        setExpenses(response.data || []);
        setFilteredExpenses(response.data || []);
      }
    } catch (error) {
      console.error('Error loading expenses:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    applyFilters(query, selectedCategory);
  };

  const handleCategoryFilter = (category: string | null) => {
    setSelectedCategory(category);
    applyFilters(searchQuery, category);
  };

  const applyFilters = (search: string, category: string | null) => {
    let filtered = expenses;

    if (search.trim()) {
      filtered = filtered.filter(
        (exp) =>
          exp.description.toLowerCase().includes(search.toLowerCase()) ||
          exp.category.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category) {
      filtered = filtered.filter((exp) => exp.category === category);
    }

    setFilteredExpenses(filtered);
  };

  const categoryIcons: Record<string, string> = {
    'Fuel': '⛽',
    'Maintenance': '🔧',
    'Repairs': '🛠️',
    'Insurance': '🛡️',
    'Registration': '📋',
    'Accessories': '🧩',
    'Cleaning': '🧼',
    'Parking': '🅿️',
    'Toll': '🛣️',
    'Other': '📌',
  };

  return (
    <ScreenContainer loading={loading} scrollable={false}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}>Expense History</Text>
      </View>

      {/* Search */}
      <Input
        label="Search"
        placeholder="Search by description or category..."
        value={searchQuery}
        onChangeText={handleSearch}
        containerStyle={styles.searchInput}
      />

      {/* Category Filter */}
      <View style={styles.filterSection}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoryScroll}
        >
          <View
            style={[
              styles.categoryFilterButton,
              {
                backgroundColor:
                  selectedCategory === null ? theme.primary : theme.surface,
                borderColor: theme.border,
              },
            ]}
          >
            <Text
              style={{
                color: selectedCategory === null ? '#fff' : theme.text,
              }}
              onPress={() => handleCategoryFilter(null)}
            >
              All
            </Text>
          </View>
          {EXPENSE_CATEGORIES.map((cat) => (
            <View
              key={cat.value}
              style={[
                styles.categoryFilterButton,
                {
                  backgroundColor:
                    selectedCategory === cat.value
                      ? theme.primary
                      : theme.surface,
                  borderColor: theme.border,
                },
              ]}
            >
              <Text
                style={{
                  color:
                    selectedCategory === cat.value ? '#fff' : theme.text,
                }}
                onPress={() => handleCategoryFilter(cat.value)}
              >
                {cat.icon} {cat.label}
              </Text>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Expenses List */}
      <FlatList
        data={filteredExpenses}
        renderItem={({ item }) => (
          <ExpenseItem
            category={item.category}
            amount={item.amount}
            description={item.description}
            date={formatDate(item.expense_date)}
            icon={categoryIcons[item.category] || '📌'}
            onPress={() => onExpenseSelected?.(item.id)}
          />
        )}
        keyExtractor={(item) => item.id.toString()}
        scrollEnabled={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
              No expenses found
            </Text>
          </View>
        }
        contentContainerStyle={styles.listContainer}
      />

      {/* Summary */}
      {filteredExpenses.length > 0 && (
        <View
          style={[
            styles.summary,
            {
              backgroundColor: theme.surface,
              borderTopColor: theme.border,
            },
          ]}
        >
          <Text style={[styles.summaryLabel, { color: theme.textSecondary }]}>
            Total:
          </Text>
          <Text style={[styles.summaryValue, { color: theme.primary }]}>
            {formatCurrency(
              filteredExpenses.reduce((sum, exp) => sum + Number(exp.amount), 0)
            )}
          </Text>
        </View>
      )}
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  searchInput: {
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  filterSection: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  categoryScroll: {
    marginBottom: 8,
  },
  categoryFilterButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    marginRight: 8,
    borderWidth: 1,
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
  },
  summary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
  },
  summaryLabel: {
    fontSize: 14,
    fontWeight: '500',
  },
  summaryValue: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});
