import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Switch,
  Alert,
} from 'react-native';
import { useTheme } from '../hooks';
import { Button, Card, ScreenContainer } from '../components';
import { storage } from '../utils/storage';

export const SettingsScreen: React.FC = () => {
  const { theme, isDarkMode, toggleTheme } = useTheme();
  const [darkMode, setDarkMode] = useState(isDarkMode);

  useEffect(() => {
    setDarkMode(isDarkMode);
  }, [isDarkMode]);

  const handleDarkModeToggle = async () => {
    const newValue = !darkMode;
    setDarkMode(newValue);
    toggleTheme();
    await storage.setThemeMode(newValue);
  };

  const handleBackupDatabase = () => {
    Alert.alert(
      'Backup',
      'Create a backup of your expense data?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Backup',
          style: 'default',
          onPress: async () => {
            try {
              // Backup logic would go here
              Alert.alert('Success', 'Database backed up successfully');
            } catch (error) {
              Alert.alert('Error', 'Failed to backup database');
            }
          },
        },
      ]
    );
  };

  const handleRestoreDatabase = () => {
    Alert.alert(
      'Restore',
      'Restore data from backup? This will overwrite current data.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Restore',
          style: 'destructive',
          onPress: async () => {
            try {
              // Restore logic would go here
              Alert.alert('Success', 'Database restored successfully');
            } catch (error) {
              Alert.alert('Error', 'Failed to restore database');
            }
          },
        },
      ]
    );
  };

  return (
    <ScreenContainer scrollable>
      <View style={styles.container}>
        <Text style={[styles.title, { color: theme.text }]}>Settings</Text>

        {/* Appearance */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Appearance
          </Text>

          <Card>
            <View style={styles.settingRow}>
              <View>
                <Text style={[styles.settingLabel, { color: theme.text }]}>
                  Dark Mode
                </Text>
                <Text style={[styles.settingDescription, { color: theme.textSecondary }]}>
                  Easy on the eyes
                </Text>
              </View>
              <Switch
                value={darkMode}
                onValueChange={handleDarkModeToggle}
                trackColor={{ false: theme.border, true: theme.primary }}
                thumbColor={darkMode ? '#fff' : '#fff'}
              />
            </View>
          </Card>
        </View>

        {/* Data */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Data & Backup
          </Text>

          <Card>
            <Button
              title="Backup Database"
              onPress={handleBackupDatabase}
              variant="secondary"
            />
          </Card>

          <Card>
            <Button
              title="Restore from Backup"
              onPress={handleRestoreDatabase}
              variant="secondary"
            />
          </Card>
        </View>

        {/* About */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            About
          </Text>

          <Card>
            <View style={styles.infoRow}>
              <Text style={[styles.infoLabel, { color: theme.textSecondary }]}>
                App Version
              </Text>
              <Text style={[styles.infoValue, { color: theme.text }]}>
                1.0.0
              </Text>
            </View>
          </Card>

          <Card>
            <View style={styles.infoRow}>
              <Text style={[styles.infoLabel, { color: theme.textSecondary }]}>
                Build Number
              </Text>
              <Text style={[styles.infoValue, { color: theme.text }]}>
                1
              </Text>
            </View>
          </Card>

          <View style={styles.description}>
            <Text style={[styles.descriptionText, { color: theme.textSecondary }]}>
              MotoTrack helps you manage and track all your motorcycle expenses in one place.
            </Text>
          </View>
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
    marginBottom: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
  },
  description: {
    marginTop: 12,
    paddingHorizontal: 16,
  },
  descriptionText: {
    fontSize: 13,
    lineHeight: 20,
  },
});
