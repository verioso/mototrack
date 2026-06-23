import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import { useTheme } from '../hooks';
import { Card, ScreenContainer } from '../components';
import { reportService } from '../services';
import { formatCurrency } from '../utils/formatters';
import { ReportData } from '../types';

export const ReportsScreen: React.FC = () => {
  const { theme } = useTheme();
  const [reports, setReports] = useState<ReportData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    try {
      setLoading(true);
      const response = await reportService.getReports();
      if (response.success) {
        setReports(response.data || null);
      } else {
        setError('Failed to load reports');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error loading reports');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <ActivityIndicator size="large" color={theme.primary} />
      </View>
    );
  }

  if (!reports) {
    return (
      <ScreenContainer scrollable>
        <Text style={[styles.title, { color: theme.text }]}>Reports</Text>
        <Text style={[styles.errorText, { color: theme.error }]}>
          {error || 'No report data available'}
        </Text>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer scrollable>
      <Text style={[styles.title, { color: theme.text }]}>Reports</Text>

      {/* Summary Cards */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          Summary
        </Text>
        <Card>
          <View style={styles.row}>
            <Text style={[styles.label, { color: theme.textSecondary }]}>
              Total Expenses
            </Text>
            <Text style={[styles.value, { color: theme.primary }]}>
              {formatCurrency(reports.totalExpenses)}
            </Text>
          </View>
        </Card>
        <Card>
          <View style={styles.row}>
            <Text style={[styles.label, { color: theme.textSecondary }]}>
              Number of Expenses
            </Text>
            <Text style={[styles.value, { color: theme.text }]}>
              {reports.monthly?.reduce((sum, m) => sum + m.count, 0) || 0}
            </Text>
          </View>
        </Card>
        <Card>
          <View style={styles.row}>
            <Text style={[styles.label, { color: theme.textSecondary }]}>
              Average Expense
            </Text>
            <Text style={[styles.value, { color: theme.info }]}>
              {formatCurrency(reports.averageExpense)}
            </Text>
          </View>
        </Card>
        <Card>
          <View style={styles.row}>
            <Text style={[styles.label, { color: theme.textSecondary }]}>
              Highest Expense
            </Text>
            <Text style={[styles.value, { color: theme.success }]}>
              {formatCurrency(reports.highestExpense)}
            </Text>
          </View>
        </Card>
        <Card>
          <View style={styles.row}>
            <Text style={[styles.label, { color: theme.textSecondary }]}>
              Lowest Expense
            </Text>
            <Text style={[styles.value, { color: theme.warning }]}>
              {formatCurrency(reports.lowestExpense)}
            </Text>
          </View>
        </Card>
      </View>

      {/* By Category */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          By Category
        </Text>
        {reports.byCategory?.map((item, index) => (
          <Card key={index}>
            <View style={styles.categoryRow}>
              <View style={styles.categoryInfo}>
                <Text style={[styles.categoryName, { color: theme.text }]}>
                  {item.category}
                </Text>
                <View style={styles.progressBar}>
                  <View
                    style={[
                      styles.progressFill,
                      {
                        width: `${item.percentage}%`,
                        backgroundColor: theme.primary,
                      },
                    ]}
                  />
                </View>
              </View>
              <View style={styles.categoryValue}>
                <Text style={[styles.categoryAmount, { color: theme.primary }]}>
                  {formatCurrency(item.amount)}
                </Text>
                <Text style={[styles.categoryPercent, { color: theme.textSecondary }]}>
                  {item.percentage}%
                </Text>
              </View>
            </View>
          </Card>
        ))}
      </View>

      {/* Monthly Breakdown */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          Monthly Breakdown
        </Text>
        {reports.monthly?.map((item, index) => (
          <Card key={index}>
            <View style={styles.row}>
              <View>
                <Text style={[styles.monthName, { color: theme.text }]}>
                  {item.month}
                </Text>
                <Text style={[styles.monthCount, { color: theme.textSecondary }]}>
                  {item.count} expenses
                </Text>
              </View>
              <Text style={[styles.monthTotal, { color: theme.primary }]}>
                {formatCurrency(item.total)}
              </Text>
            </View>
          </Card>
        ))}
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    marginTop: 16,
    paddingHorizontal: 16,
  },
  section: {
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
  },
  value: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  categoryInfo: {
    flex: 1,
    marginRight: 12,
  },
  categoryName: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  categoryValue: {
    alignItems: 'flex-end',
  },
  categoryAmount: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  categoryPercent: {
    fontSize: 12,
  },
  monthName: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 2,
  },
  monthCount: {
    fontSize: 12,
  },
  monthTotal: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  errorText: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 20,
  },
});
