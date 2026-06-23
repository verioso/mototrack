import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Image,
  ActivityIndicator,
  Modal,
  Pressable,
  Platform,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useTheme, useAuth } from '../hooks';
import { authService } from '../services';
import { storage } from '../utils/storage';
import { Input } from '../components';

const DEFAULT_AVATAR = require('../../assets/images/default-avatar.png');

interface ProfileScreenProps {
  onLogout?: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ onLogout }) => {
  const { theme } = useTheme();
  const { user, logout } = useAuth();

  const [avatarUri, setAvatarUri] = useState<string | null>(null);
  const [avatarLoading, setAvatarLoading] = useState(false);
  const [showAvatarPicker, setShowAvatarPicker] = useState(false);

  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [loading, setLoading] = useState(false);
  const [pwError, setPwError] = useState('');
  const [pwSuccess, setPwSuccess] = useState('');

  useEffect(() => {
    storage.getAvatarUri().then(uri => {
      if (uri) setAvatarUri(uri);
    });
  }, []);

  const getInitials = () => {
    const name = user?.fullname || user?.username || '?';
    return name.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2);
  };

  // ── Gallery picker ──────────────────────────────────────────────
  const pickFromLibrary = async () => {
    setShowAvatarPicker(false);
    // Small delay so modal closes before picker opens
    setTimeout(async () => {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Permission Required',
          'Please allow access to your photo library in Settings to choose a profile picture.',
        );
        return;
      }
      setAvatarLoading(true);
      try {
        const result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ['images'],
          allowsEditing: true,
          aspect: [1, 1],
          quality: 0.85,
        });
        if (!result.canceled && result.assets[0]) {
          const uri = result.assets[0].uri;
          setAvatarUri(uri);
          await storage.setAvatarUri(uri);
        }
      } catch (e) {
        Alert.alert('Error', 'Could not open photo library.');
      } finally {
        setAvatarLoading(false);
      }
    }, 300);
  };

  // ── Camera picker ───────────────────────────────────────────────
  const pickFromCamera = async () => {
    setShowAvatarPicker(false);
    setTimeout(async () => {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Permission Required',
          'Please allow camera access in Settings to take a profile photo.',
        );
        return;
      }
      setAvatarLoading(true);
      try {
        const result = await ImagePicker.launchCameraAsync({
          mediaTypes: ['images'],
          allowsEditing: true,
          aspect: [1, 1],
          quality: 0.85,
        });
        if (!result.canceled && result.assets[0]) {
          const uri = result.assets[0].uri;
          setAvatarUri(uri);
          await storage.setAvatarUri(uri);
        }
      } catch (e) {
        Alert.alert('Error', 'Could not open camera.');
      } finally {
        setAvatarLoading(false);
      }
    }, 300);
  };

  // ── Remove avatar ───────────────────────────────────────────────
  const removeAvatar = async () => {
    setShowAvatarPicker(false);
    setAvatarUri(null);
    await storage.removeAvatarUri();
  };

  // ── Change password ─────────────────────────────────────────────
  const handleChangePassword = async () => {
    setPwError('');
    setPwSuccess('');
    if (!oldPassword || !newPassword || !confirmPassword) {
      setPwError('Please fill in all password fields');
      return;
    }
    if (newPassword.length < 6) {
      setPwError('New password must be at least 6 characters');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPwError('New passwords do not match');
      return;
    }
    setLoading(true);
    try {
      const response = await authService.updatePassword({
        old_password: oldPassword,
        new_password: newPassword,
      });
      if (response.success) {
        setPwSuccess('Password changed successfully!');
        setOldPassword(''); setNewPassword(''); setConfirmPassword('');
        setTimeout(() => { setIsChangingPassword(false); setPwSuccess(''); }, 1500);
      } else {
        setPwError(response.message || 'Failed to change password');
      }
    } catch {
      setPwError('Connection error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // ── Logout ──────────────────────────────────────────────────────
  const handleLogout = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out of MotoTrack?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: async () => {
          await logout();
          // onLogout is optional extra callback — only call if provided AND different from logout
          if (onLogout && onLogout !== logout) onLogout();
        },
      },
    ]);
  };

  // ── Render ──────────────────────────────────────────────────────
  return (
    <>
      <ScrollView
        style={[styles.container, { backgroundColor: theme.background }]}
        showsVerticalScrollIndicator={false}
      >
        <StatusBar barStyle="light-content" backgroundColor="#FF6B6B" />

        {/* ── Banner ── */}
        <View style={styles.banner}>
          {/* Tappable avatar */}
          <TouchableOpacity
            style={styles.avatarWrapper}
            onPress={() => setShowAvatarPicker(true)}
            activeOpacity={0.85}
            accessibilityLabel="Change profile picture"
          >
            {avatarLoading ? (
              <View style={styles.avatarCircle}>
                <ActivityIndicator color="#fff" size="large" />
              </View>
            ) : avatarUri ? (
              <Image source={{ uri: avatarUri }} style={styles.avatarImage} />
            ) : (
              <View style={styles.avatarCircle}>
                <Text style={styles.avatarInitials}>{getInitials()}</Text>
              </View>
            )}

            {/* Edit badge */}
            <View style={styles.editBadge}>
              <Text style={styles.editBadgeIcon}>✏️</Text>
            </View>
          </TouchableOpacity>

          <Text style={styles.bannerName}>{user?.fullname || 'Rider'}</Text>
          <Text style={styles.bannerUsername}>@{user?.username}</Text>

          {/* Tap hint */}
          <TouchableOpacity
            style={styles.changePhotoHint}
            onPress={() => setShowAvatarPicker(true)}
          >
            <Text style={styles.changePhotoHintText}>📷  Change Profile Photo</Text>
          </TouchableOpacity>

          <View style={styles.badgeRow}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>🏍️  MotoTrack Member</Text>
            </View>
          </View>
        </View>

        <View style={styles.body}>
          {/* ── Account Info ── */}
          <View style={[styles.section, { backgroundColor: theme.surface }]}>
            <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>Account Info</Text>
            <View style={styles.infoRow}>
              <Text style={styles.infoIcon}>👤</Text>
              <View style={styles.infoContent}>
                <Text style={[styles.infoLabel, { color: theme.textTertiary }]}>Full Name</Text>
                <Text style={[styles.infoValue, { color: theme.text }]}>{user?.fullname || '—'}</Text>
              </View>
            </View>
            <View style={[styles.separator, { backgroundColor: theme.border }]} />
            <View style={styles.infoRow}>
              <Text style={styles.infoIcon}>🆔</Text>
              <View style={styles.infoContent}>
                <Text style={[styles.infoLabel, { color: theme.textTertiary }]}>Username</Text>
                <Text style={[styles.infoValue, { color: theme.text }]}>@{user?.username || '—'}</Text>
              </View>
            </View>
          </View>

          {/* ── Security ── */}
          <View style={[styles.section, { backgroundColor: theme.surface }]}>
            <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>Security</Text>
            {!isChangingPassword ? (
              <TouchableOpacity style={styles.securityRow} onPress={() => setIsChangingPassword(true)} activeOpacity={0.7}>
                <Text style={styles.infoIcon}>🔒</Text>
                <View style={styles.infoContent}>
                  <Text style={[styles.infoValue, { color: theme.text }]}>Change Password</Text>
                  <Text style={[styles.infoLabel, { color: theme.textTertiary }]}>Update your account password</Text>
                </View>
                <Text style={[styles.chevron, { color: theme.textTertiary }]}>›</Text>
              </TouchableOpacity>
            ) : (
              <View style={styles.pwForm}>
                {pwError ? (
                  <View style={styles.errorBox}>
                    <Text style={styles.errorIcon}>⚠️</Text>
                    <Text style={styles.errorText}>{pwError}</Text>
                  </View>
                ) : null}
                {pwSuccess ? (
                  <View style={styles.successBox}>
                    <Text style={styles.successIcon}>✅</Text>
                    <Text style={styles.successText}>{pwSuccess}</Text>
                  </View>
                ) : null}

                {[
                  { label: 'Current Password', val: oldPassword, set: setOldPassword, show: showOld, setShow: setShowOld, icon: '🔒', ph: 'Current password' },
                  { label: 'New Password', val: newPassword, set: setNewPassword, show: showNew, setShow: setShowNew, icon: '🔑', ph: 'Min. 6 characters' },
                ].map((field) => (
                  <View key={field.label} style={styles.fieldGroup}>
                    <Text style={[styles.fieldLabel, { color: theme.textSecondary }]}>{field.label}</Text>
                    <View style={[styles.inputWrapper, { backgroundColor: theme.background, borderColor: theme.border }]}>
                      <Text style={styles.inputIcon}>{field.icon}</Text>
                      <Input placeholder={field.ph} value={field.val} onChangeText={field.set}
                        secureTextEntry={!field.show} editable={!loading}
                        containerStyle={styles.inputInner} style={styles.inputText} />
                      <TouchableOpacity onPress={() => field.setShow((v: boolean) => !v)} style={styles.eyeBtn}>
                        <Text style={styles.eyeIcon}>{field.show ? '🙈' : '👁️'}</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                ))}

                <View style={styles.fieldGroup}>
                  <Text style={[styles.fieldLabel, { color: theme.textSecondary }]}>Confirm New Password</Text>
                  <View style={[styles.inputWrapper, {
                    backgroundColor: theme.background,
                    borderColor: confirmPassword && confirmPassword === newPassword ? '#4CAF50' : theme.border,
                  }]}>
                    <Text style={styles.inputIcon}>✅</Text>
                    <Input placeholder="Repeat new password" value={confirmPassword} onChangeText={setConfirmPassword}
                      secureTextEntry editable={!loading} containerStyle={styles.inputInner} style={styles.inputText} />
                  </View>
                </View>

                <View style={styles.pwBtnRow}>
                  <TouchableOpacity style={[styles.cancelBtn, { borderColor: theme.border }]}
                    onPress={() => { setIsChangingPassword(false); setOldPassword(''); setNewPassword(''); setConfirmPassword(''); setPwError(''); setPwSuccess(''); }}
                    disabled={loading}>
                    <Text style={[styles.cancelBtnText, { color: theme.textSecondary }]}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={[styles.saveBtn, loading && { opacity: 0.65 }]} onPress={handleChangePassword} disabled={loading}>
                    <Text style={styles.saveBtnText}>{loading ? 'Saving...' : 'Save'}</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </View>

          {/* ── Sign Out ── */}
          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout} activeOpacity={0.85}>
            <Text style={styles.logoutIcon}>🚪</Text>
            <Text style={styles.logoutText}>Sign Out</Text>
          </TouchableOpacity>

          <Text style={[styles.version, { color: theme.textTertiary }]}>MotoTrack v1.0.0</Text>
        </View>
      </ScrollView>

      {/* ── Avatar Picker Bottom Sheet ── */}
      <Modal
        visible={showAvatarPicker}
        transparent
        animationType="slide"
        onRequestClose={() => setShowAvatarPicker(false)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setShowAvatarPicker(false)}>
          <Pressable style={[styles.sheet, { backgroundColor: theme.background }]} onPress={() => {}}>
            {/* Handle bar */}
            <View style={[styles.sheetHandle, { backgroundColor: theme.border }]} />

            <Text style={[styles.sheetTitle, { color: theme.text }]}>Profile Photo</Text>
            <Text style={[styles.sheetSubtitle, { color: theme.textSecondary }]}>
              Choose how you'd like to update your photo
            </Text>

            {/* Preview of current avatar */}
            <View style={styles.sheetPreview}>
              {avatarUri ? (
                <Image source={{ uri: avatarUri }} style={styles.sheetPreviewImage} />
              ) : (
                <View style={[styles.sheetPreviewCircle, { backgroundColor: '#FF6B6B' }]}>
                  <Text style={styles.sheetPreviewInitials}>{getInitials()}</Text>
                </View>
              )}
            </View>

            {/* Options */}
            <TouchableOpacity style={[styles.sheetOption, { backgroundColor: theme.surface }]} onPress={pickFromLibrary} activeOpacity={0.8}>
              <View style={[styles.sheetOptionIcon, { backgroundColor: '#E8F4FD' }]}>
                <Text style={styles.sheetOptionEmoji}>🖼️</Text>
              </View>
              <View style={styles.sheetOptionText}>
                <Text style={[styles.sheetOptionTitle, { color: theme.text }]}>Choose from Gallery</Text>
                <Text style={[styles.sheetOptionSub, { color: theme.textSecondary }]}>Pick a photo from your library</Text>
              </View>
              <Text style={[styles.chevron, { color: theme.textTertiary }]}>›</Text>
            </TouchableOpacity>

            {Platform.OS !== 'web' && (
              <TouchableOpacity style={[styles.sheetOption, { backgroundColor: theme.surface }]} onPress={pickFromCamera} activeOpacity={0.8}>
                <View style={[styles.sheetOptionIcon, { backgroundColor: '#E8FDF0' }]}>
                  <Text style={styles.sheetOptionEmoji}>📷</Text>
                </View>
                <View style={styles.sheetOptionText}>
                  <Text style={[styles.sheetOptionTitle, { color: theme.text }]}>Take a Photo</Text>
                  <Text style={[styles.sheetOptionSub, { color: theme.textSecondary }]}>Use your camera</Text>
                </View>
                <Text style={[styles.chevron, { color: theme.textTertiary }]}>›</Text>
              </TouchableOpacity>
            )}

            {avatarUri ? (
              <TouchableOpacity style={[styles.sheetOption, { backgroundColor: '#FFF0F0' }]} onPress={removeAvatar} activeOpacity={0.8}>
                <View style={[styles.sheetOptionIcon, { backgroundColor: '#FFE0E0' }]}>
                  <Text style={styles.sheetOptionEmoji}>🗑️</Text>
                </View>
                <View style={styles.sheetOptionText}>
                  <Text style={[styles.sheetOptionTitle, { color: '#E85555' }]}>Remove Photo</Text>
                  <Text style={[styles.sheetOptionSub, { color: '#E8777777' }]}>Revert to initials</Text>
                </View>
              </TouchableOpacity>
            ) : null}

            <TouchableOpacity style={[styles.sheetCancel, { borderColor: theme.border }]} onPress={() => setShowAvatarPicker(false)} activeOpacity={0.8}>
              <Text style={[styles.sheetCancelText, { color: theme.textSecondary }]}>Cancel</Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
};

const AVATAR_SIZE = 104;
const SHEET_PREVIEW_SIZE = 80;

const styles = StyleSheet.create({
  container: { flex: 1 },

  /* ── Banner ── */
  banner: {
    backgroundColor: '#FF6B6B',
    paddingTop: 50,
    paddingBottom: 28,
    alignItems: 'center',
  },
  avatarWrapper: {
    position: 'relative',
    marginBottom: 12,
  },
  avatarCircle: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    backgroundColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.75)',
  },
  avatarImage: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.75)',
  },
  avatarInitials: {
    fontSize: 36,
    fontWeight: '800',
    color: '#fff',
  },
  editBadge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
  },
  editBadgeIcon: { fontSize: 13 },
  bannerName: { fontSize: 22, fontWeight: '700', color: '#fff', marginBottom: 3 },
  bannerUsername: { fontSize: 13, color: 'rgba(255,255,255,0.8)', marginBottom: 10 },
  changePhotoHint: {
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 6,
    marginBottom: 12,
  },
  changePhotoHintText: { color: '#fff', fontSize: 12, fontWeight: '600' },
  badgeRow: { flexDirection: 'row' },
  badge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 5,
  },
  badgeText: { color: '#fff', fontSize: 12, fontWeight: '600' },

  /* ── Body ── */
  body: { padding: 16, paddingBottom: 40, gap: 14 },
  section: {
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  sectionTitle: { fontSize: 11, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 14 },
  infoRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6 },
  infoIcon: { fontSize: 20, marginRight: 14, width: 26, textAlign: 'center' },
  infoContent: { flex: 1 },
  infoLabel: { fontSize: 11, marginBottom: 2 },
  infoValue: { fontSize: 15, fontWeight: '600' },
  separator: { height: 1, marginVertical: 10, marginLeft: 40 },
  securityRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6 },
  chevron: { fontSize: 22 },

  /* Password form */
  pwForm: { gap: 4 },
  errorBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF0F0', borderRadius: 10, padding: 10, marginBottom: 10, borderWidth: 1, borderColor: '#FFD0D0' },
  errorIcon: { fontSize: 13, marginRight: 7 },
  errorText: { color: '#E85555', fontSize: 12, flex: 1 },
  successBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F0FFF4', borderRadius: 10, padding: 10, marginBottom: 10, borderWidth: 1, borderColor: '#C6F6D5' },
  successIcon: { fontSize: 13, marginRight: 7 },
  successText: { color: '#2F855A', fontSize: 12, flex: 1 },
  fieldGroup: { marginBottom: 10 },
  fieldLabel: { fontSize: 11, fontWeight: '600', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.5 },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', borderWidth: 1.5, borderRadius: 12, paddingHorizontal: 10 },
  inputIcon: { fontSize: 14, marginRight: 8 },
  inputInner: { flex: 1, marginBottom: 0 },
  inputText: { borderWidth: 0, backgroundColor: 'transparent', paddingHorizontal: 0, paddingVertical: 10, fontSize: 14 },
  eyeBtn: { padding: 6 },
  eyeIcon: { fontSize: 14 },
  pwBtnRow: { flexDirection: 'row', gap: 10, marginTop: 6 },
  cancelBtn: { flex: 1, borderWidth: 1.5, borderRadius: 12, paddingVertical: 12, alignItems: 'center' },
  cancelBtnText: { fontSize: 14, fontWeight: '600' },
  saveBtn: { flex: 1, backgroundColor: '#FF6B6B', borderRadius: 12, paddingVertical: 12, alignItems: 'center', shadowColor: '#FF6B6B', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.35, shadowRadius: 6, elevation: 4 },
  saveBtnText: { color: '#fff', fontSize: 14, fontWeight: '700' },

  /* Logout */
  logoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFF0F0', borderRadius: 16, paddingVertical: 16, borderWidth: 1.5, borderColor: '#FFD0D0', gap: 10 },
  logoutIcon: { fontSize: 18 },
  logoutText: { color: '#E85555', fontSize: 16, fontWeight: '700' },
  version: { textAlign: 'center', fontSize: 12, marginTop: 8 },

  /* ── Bottom Sheet Modal ── */
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 20,
    paddingBottom: 36,
    paddingTop: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 16,
  },
  sheetHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 20,
  },
  sheetTitle: { fontSize: 18, fontWeight: '700', marginBottom: 4, textAlign: 'center' },
  sheetSubtitle: { fontSize: 13, textAlign: 'center', marginBottom: 20 },

  /* Avatar preview inside sheet */
  sheetPreview: { alignItems: 'center', marginBottom: 20 },
  sheetPreviewImage: {
    width: SHEET_PREVIEW_SIZE,
    height: SHEET_PREVIEW_SIZE,
    borderRadius: SHEET_PREVIEW_SIZE / 2,
    borderWidth: 3,
    borderColor: '#FF6B6B',
  },
  sheetPreviewCircle: {
    width: SHEET_PREVIEW_SIZE,
    height: SHEET_PREVIEW_SIZE,
    borderRadius: SHEET_PREVIEW_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#FF6B6B',
  },
  sheetPreviewInitials: { fontSize: 28, fontWeight: '800', color: '#fff' },

  /* Option rows */
  sheetOption: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
  },
  sheetOptionIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  sheetOptionEmoji: { fontSize: 22 },
  sheetOptionText: { flex: 1 },
  sheetOptionTitle: { fontSize: 15, fontWeight: '600', marginBottom: 2 },
  sheetOptionSub: { fontSize: 12 },

  sheetCancel: {
    borderWidth: 1.5,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 4,
  },
  sheetCancelText: { fontSize: 15, fontWeight: '600' },
});
