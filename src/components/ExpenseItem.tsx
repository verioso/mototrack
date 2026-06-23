import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { useTheme } from '../hooks';

interface ExpenseItemProps {
  category: string;
  amount: number;
  description: string;
  date: string;
  icon?: string;
  onPress?: () => void;
  containerStyle?: ViewStyle;
}

export const ExpenseItem: React.FC<ExpenseItemProps> = ({
  category,
  amount,
  description,
  date,
  icon,
  onPress,
  containerStyle,
}) => {
  const { theme } = useTheme();

  return (
    <TouchableOpacity
      style={[
        styles.container,
        {
          backgroundColor: theme.surface,
          borderColor: theme.border,
        },
        containerStyle,
      ]}
      onPress={onPress}
    >
      <View style={styles.iconContainer}>
        {icon && <Text style={styles.icon}>{icon}</Text>}
      </View>
      <View style={styles.content}>
        <Text style={[styles.category, { color: theme.text }]}>{category}</Text>
        <Text
          style={[styles.description, { color: theme.textSecondary }]}
          numberOfLines={1}
        >
          {description}
        </Text>
      </View>
      <View style={styles.rightContent}>
        <Text style={[styles.amount, { color: theme.primary }]}>
          ${Number(amount).toFixed(2)}
        </Text>
        <Text style={[styles.date, { color: theme.textTertiary }]}>
          {date}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
  },
  iconContainer: {
    marginRight: 12,
  },
  icon: {
    fontSize: 24,
  },
  content: {
    flex: 1,
  },
  category: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  description: {
    fontSize: 12,
  },
  rightContent: {
    alignItems: 'flex-end',
  },
  amount: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 2,
  },
  date: {
    fontSize: 11,
  },
});
