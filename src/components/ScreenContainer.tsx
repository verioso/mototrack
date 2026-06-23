import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { useTheme } from '../hooks';

interface ScreenContainerProps {
  children: React.ReactNode;
  loading?: boolean;
  error?: string;
  scrollable?: boolean;
  noPadding?: boolean;
}

export const ScreenContainer: React.FC<ScreenContainerProps> = ({
  children,
  loading = false,
  error,
  scrollable = true,
  noPadding = false,
}) => {
  const { theme } = useTheme();

  const content = (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.background },
        !noPadding && styles.padding,
      ]}
    >
      {loading ? (
        <View style={styles.centerContent}>
          <ActivityIndicator size="large" color={theme.primary} />
        </View>
      ) : error ? (
        <View style={styles.centerContent}>
          <Text style={[styles.errorText, { color: theme.error }]}>
            {error}
          </Text>
        </View>
      ) : (
        children
      )}
    </View>
  );

  if (scrollable) {
    return (
      <ScrollView
        style={[styles.scroll, { backgroundColor: theme.background }]}
        showsVerticalScrollIndicator={false}
      >
        {content}
      </ScrollView>
    );
  }

  return content;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  padding: {
    padding: 16,
  },
  scroll: {
    flex: 1,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 200,
  },
  errorText: {
    fontSize: 16,
    textAlign: 'center',
  },
});
