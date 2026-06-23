import {
  Camera,
  CheckCircle2,
  CheckSquare,
  ChevronRight,
  Chrome,
  Eye, EyeOff,
  Facebook,
  Lock,
  Mail,
  Phone,
  Square,
  User,
  XCircle
} from 'lucide-react-native';
import React, { useRef, useState } from 'react';
import {
  ActivityIndicator,
  Animated,
  Dimensions,
  KeyboardAvoidingView,
  Modal,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

const { width, height } = Dimensions.get('window');

// --- THEME COLOR DEFINITIONS (MD3 Compliance) ---
const COLORS = {
  primary: '#0052CC',       // Modern Track Blue
  background: '#F8F9FA',    // Light Neutral Surface
  surface: '#FFFFFF',       // Card/Input Fill
  textDark: '#121212',      // Deep Obsidian Gray
  textMuted: '#6C757D',     // Cool Gray
  error: '#DC3545',         // Validation Red
  success: '#198754',       // Success Green
  border: '#CED4DA'         // Muted Field Boundaries
};

export default function App() {
  // Navigation Animation Toggle state
  const [isRegisterScreen, setIsRegisterScreen] = useState(false);
  const slideAnim = useRef(new Animated.Value(0)).current; // 0 = Login, 1 = Register

  // --- FORM FIELD STATES ---
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [showRegPassword, setShowRegPassword] = useState(false);

  // --- INTERACTION & SYSTEM STATES ---
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [dialog, setDialog] = useState<{ visible: boolean; type: 'success' | 'error'; message: string }>({
    visible: false,
    type: 'success',
    message: ''
  });

  // --- SCREEN SWITCH SLIDE ANIMATION ---
  const switchScreen = (toRegister: boolean) => {
    setErrors({});
    setIsRegisterScreen(toRegister);
    Animated.timing(slideAnim, {
      toValue: toRegister ? 1 : 0,
      duration: 400,
      useNativeDriver: true,
    }).start();
  };

  // --- FRONT-END ENGINE INLINE VALIDATION ---
  const validateLogin = () => {
    let tempErrors: { [key: string]: string } = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!loginEmail) tempErrors.loginEmail = 'Email address is required';
    else if (!emailRegex.test(loginEmail)) tempErrors.loginEmail = 'Enter a valid email structure';
    if (!loginPassword) tempErrors.loginPassword = 'Password field cannot be empty';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const validateRegistration = () => {
    let tempErrors: { [key: string]: string } = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!regName.trim()) tempErrors.regName = 'Full Name is required';
    if (!regEmail) tempErrors.regEmail = 'Email address is required';
    else if (!emailRegex.test(regEmail)) tempErrors.regEmail = 'Enter a valid email structure';
    if (!regPassword) tempErrors.regPassword = 'Password is required';
    else if (regPassword.length < 6) tempErrors.regPassword = 'Password must be at least 6 characters';
    if (regPassword !== regConfirmPassword) tempErrors.regConfirmPassword = 'Passwords do not match';
    if (!acceptTerms) tempErrors.terms = 'You must accept the Terms and Conditions';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  // --- ACTION SIMULATIONS ---
  const handleLoginSubmit = () => {
    if (!validateLogin()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setDialog({ visible: true, type: 'success', message: 'Welcome back to MotoTrack! Security token generated.' });
    }, 1800);
  };

  const handleRegisterSubmit = () => {
    if (!validateRegistration()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setDialog({ visible: true, type: 'success', message: 'Account successfully registered to the database nodes!' });
      switchScreen(false);
    }, 2000);
  };

  // Interpolated Transforms for Screen Transitions
  const loginTranslateX = slideAnim.interpolate({ inputRange: [0, 1], outputRange: [0, -width] });
  const registerTranslateX = slideAnim.interpolate({ inputRange: [0, 1], outputRange: [width, 0] });

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        
        {/* BACKGROUND ABSTRACT DESIGN LANGUAGE */}
        <View style={styles.abstractShapeBackground} pointerEvents="none">
          <View style={[styles.abstractShape, { transform: [{ rotate: '45deg' }], top: -height * 0.1, right: -width * 0.2, backgroundColor: '#E6F0FF' }]} />
          <View style={[styles.abstractShape, { transform: [{ rotate: '-25deg' }], bottom: -height * 0.15, left: -width * 0.3, backgroundColor: '#F1F3F5', width: 350, height: 350 }]} />
        </View>

        <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
          
          {/* TOP GRAPHIC HERO BRANDING ARCHITECTURE */}
          <View style={styles.brandingWrapper}>
            <View style={styles.logoBadgeM3}>
              <Text style={styles.logoBadgeText}>MT</Text>
            </View>
            <Text style={styles.brandTitle}>MotoTrack</Text>
            <Text style={styles.brandSub}>Fleet Management & Telematics</Text>
          </View>

          {/* DUAL SLIDING SCREENS FRAME CONTAINER */}
          <View style={styles.animatedScreensContainer}>
            
            {/* LOGIN SCREEN SECTION */}
            <Animated.View style={[styles.screenFrame, { transform: [{ translateX: loginTranslateX }] }]}>
              <Text style={styles.screenHeading}>Welcome Back</Text>
              <Text style={styles.screenSubheading}>Sign in to trace your telemetry arrays real-time.</Text>

              {/* Input: Email */}
              <View style={[styles.inputGroup, errors.loginEmail ? styles.inputGroupError : null]}>
                <Mail color={COLORS.textMuted} size={20} style={styles.fieldIcon} />
                <TextInput
                  placeholder="Email Address"
                  placeholderTextColor={COLORS.textMuted}
                  style={styles.fieldInput}
                  value={loginEmail}
                  onChangeText={setLoginEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
              {errors.loginEmail && <Text style={styles.errorText}>{errors.loginEmail}</Text>}

              {/* Input: Password */}
              <View style={[styles.inputGroup, errors.loginPassword ? styles.inputGroupError : null]}>
                <Lock color={COLORS.textMuted} size={20} style={styles.fieldIcon} />
                <TextInput
                  placeholder="Password"
                  placeholderTextColor={COLORS.textMuted}
                  secureTextEntry={!showLoginPassword}
                  style={styles.fieldInput}
                  value={loginPassword}
                  onChangeText={setLoginPassword}
                  autoCapitalize="none"
                />
                <TouchableOpacity onPress={() => setShowLoginPassword(!showLoginPassword)} style={styles.fieldToggle}>
                  {showLoginPassword ? <EyeOff color={COLORS.textMuted} size={20} /> : <Eye color={COLORS.textMuted} size={20} />}
                </TouchableOpacity>
              </View>
              {errors.loginPassword && <Text style={styles.errorText}>{errors.loginPassword}</Text>}

              {/* Row: Remember Me & Forgot Password */}
              <View style={styles.rowUtilityActions}>
                <TouchableOpacity style={styles.checkboxTouchContainer} onPress={() => setRememberMe(!rememberMe)}>
                  {rememberMe ? <CheckSquare color={COLORS.primary} size={20} /> : <Square color={COLORS.textMuted} size={20} />}
                  <Text style={styles.checkboxLabel}>Remember Me</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setDialog({ visible: true, type: 'error', message: 'Password recovery stream simulated. Reset link routed.' })}>
                  <Text style={styles.linkTextAction}>Forgot Password?</Text>
                </TouchableOpacity>
              </View>

              {/* Execution Action Button */}
              {loading ? (
                <ActivityIndicator size="large" color={COLORS.primary} style={{ marginVertical: 12 }} />
              ) : (
                <TouchableOpacity style={styles.primaryActionButton} onPress={handleLoginSubmit}>
                  <Text style={styles.actionButtonText}>Access System</Text>
                  <ChevronRight color="#FFF" size={20} />
                </TouchableOpacity>
              )}

              {/* MD3 Compliant Social Divider */}
              <View style={styles.socialDividerSection}>
                <View style={styles.dividerHairline} />
                <Text style={styles.dividerTypography}>OR SECURE IDENTITY VIA</Text>
                <View style={styles.dividerHairline} />
              </View>

              {/* OAuth Handlers Grid */}
              <View style={styles.socialFederatedRow}>
                <TouchableOpacity style={styles.oauthButton} onPress={() => setDialog({ visible: true, type: 'success', message: 'Firebase Google Account handshake resolved.' })}>
                  <Chrome color={COLORS.textDark} size={18} style={{ marginRight: 8 }} />
                  <Text style={styles.oauthText}>Google</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.oauthButton} onPress={() => setDialog({ visible: true, type: 'success', message: 'Firebase Facebook Account handshake resolved.' })}>
                  <Facebook color={COLORS.textDark} size={18} style={{ marginRight: 8 }} />
                  <Text style={styles.oauthText}>Facebook</Text>
                </TouchableOpacity>
              </View>

              {/* Bottom Screen Redirection */}
              <TouchableOpacity style={styles.footerContextLink} onPress={() => switchScreen(true)}>
                <Text style={styles.footerNormalText}>Don't have an account? <Text style={styles.footerAccentText}>Register</Text></Text>
              </TouchableOpacity>
            </Animated.View>

            {/* REGISTRATION SCREEN SECTION */}
            <Animated.View style={[styles.screenFrame, { position: 'absolute', transform: [{ translateX: registerTranslateX }] }]}>
              <Text style={styles.screenHeading}>Create Account</Text>
              <Text style={styles.screenSubheading}>Provision telemetry spaces for your performance units.</Text>

              {/* Upload Profile Picture Avatar Wireframe */}
              <View style={styles.avatarUploaderCenter}>
                <View style={styles.avatarCircleFrame}>
                  <Camera color={COLORS.textMuted} size={28} />
                  <View style={styles.cameraIconBadge}>
                    <PlusIconSmall />
                  </View>
                </View>
              </View>

              {/* Input: Full Name */}
              <View style={[styles.inputGroup, errors.regName ? styles.inputGroupError : null]}>
                <User color={COLORS.textMuted} size={20} style={styles.fieldIcon} />
                <TextInput
                  placeholder="Full Name"
                  placeholderTextColor={COLORS.textMuted}
                  style={styles.fieldInput}
                  value={regName}
                  onChangeText={setRegName}
                />
              </View>
              {errors.regName && <Text style={styles.errorText}>{errors.regName}</Text>}

              {/* Input: Email */}
              <View style={[styles.inputGroup, errors.regEmail ? styles.inputGroupError : null]}>
                <Mail color={COLORS.textMuted} size={20} style={styles.fieldIcon} />
                <TextInput
                  placeholder="Email Address"
                  placeholderTextColor={COLORS.textMuted}
                  style={styles.fieldInput}
                  value={regEmail}
                  onChangeText={setRegEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
              {errors.regEmail && <Text style={styles.errorText}>{errors.regEmail}</Text>}

              {/* Input: Phone Number (Optional Element) */}
              <View style={styles.inputGroup}>
                <Phone color={COLORS.textMuted} size={20} style={styles.fieldIcon} />
                <TextInput
                  placeholder="Phone Number (Optional)"
                  placeholderTextColor={COLORS.textMuted}
                  style={styles.fieldInput}
                  value={regPhone}
                  onChangeText={setRegPhone}
                  keyboardType="phone-pad"
                />
              </View>

              {/* Input: Password */}
              <View style={[styles.inputGroup, errors.regPassword ? styles.inputGroupError : null]}>
                <Lock color={COLORS.textMuted} size={20} style={styles.fieldIcon} />
                <TextInput
                  placeholder="Password"
                  placeholderTextColor={COLORS.textMuted}
                  secureTextEntry={!showRegPassword}
                  style={styles.fieldInput}
                  value={regPassword}
                  onChangeText={setRegPassword}
                  autoCapitalize="none"
                />
                <TouchableOpacity onPress={() => setShowRegPassword(!showRegPassword)} style={styles.fieldToggle}>
                  {showRegPassword ? <EyeOff color={COLORS.textMuted} size={20} /> : <Eye color={COLORS.textMuted} size={20} />}
                </TouchableOpacity>
              </View>
              {errors.regPassword && <Text style={styles.errorText}>{errors.regPassword}</Text>}

              {/* Input: Confirm Password */}
              <View style={[styles.inputGroup, errors.regConfirmPassword ? styles.inputGroupError : null]}>
                <Lock color={COLORS.textMuted} size={20} style={styles.fieldIcon} />
                <TextInput
                  placeholder="Confirm Password"
                  placeholderTextColor={COLORS.textMuted}
                  secureTextEntry={!showRegPassword}
                  style={styles.fieldInput}
                  value={regConfirmPassword}
                  onChangeText={setRegConfirmPassword}
                  autoCapitalize="none"
                />
              </View>
              {errors.regConfirmPassword && <Text style={styles.errorText}>{errors.regConfirmPassword}</Text>}

              {/* Row: Terms Integration */}
              <TouchableOpacity style={styles.termsWrapperTouch} onPress={() => setAcceptTerms(!acceptTerms)}>
                {acceptTerms ? <CheckSquare color={COLORS.primary} size={20} /> : <Square color={COLORS.textMuted} size={20} />}
                <Text style={styles.checkboxLabel}>I accept the <Text style={styles.linkTextAction}>Terms and Conditions</Text></Text>
              </TouchableOpacity>
              {errors.terms && <Text style={styles.errorText}>{errors.terms}</Text>}

              {/* Execution Account Generation Trigger */}
              {loading ? (
                <ActivityIndicator size="large" color={COLORS.primary} style={{ marginVertical: 12 }} />
              ) : (
                <TouchableOpacity style={styles.primaryActionButton} onPress={handleRegisterSubmit}>
                  <Text style={styles.actionButtonText}>Create Workspace</Text>
                  <ChevronRight color="#FFF" size={20} />
                </TouchableOpacity>
              )}

              {/* Social OAuth Fallback Blocks */}
              <View style={styles.socialDividerSection}>
                <View style={styles.dividerHairline} />
                <Text style={styles.dividerTypography}>OR SIGN UP VIA</Text>
                <View style={styles.dividerHairline} />
              </View>

              <View style={styles.socialFederatedRow}>
                <TouchableOpacity style={styles.oauthButton} onPress={() => setDialog({ visible: true, type: 'success', message: 'Google Federated profile schema acquired.' })}>
                  <Chrome color={COLORS.textDark} size={18} style={{ marginRight: 8 }} />
                  <Text style={styles.oauthText}>Google</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.oauthButton} onPress={() => setDialog({ visible: true, type: 'success', message: 'Facebook Federated profile schema acquired.' })}>
                  <Facebook color={COLORS.textDark} size={18} style={{ marginRight: 8 }} />
                  <Text style={styles.oauthText}>Facebook</Text>
                </TouchableOpacity>
              </View>

              {/* Bottom Screen Redirection */}
              <TouchableOpacity style={styles.footerContextLink} onPress={() => switchScreen(false)}>
                <Text style={styles.footerNormalText}>Already have an account? <Text style={styles.footerAccentText}>Login</Text></Text>
              </TouchableOpacity>
            </Animated.View>

          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* --- MATERIAL DESIGN FEEDBACK MODAL DIALOG --- */}
      <Modal visible={dialog.visible} transparent animationType="fade">
        <View style={styles.modalBackdropContext}>
          <View style={styles.dialogCardStructure}>
            {dialog.type === 'success' ? (
              <CheckCircle2 color={COLORS.success} size={48} style={styles.dialogStateIcon} />
            ) : (
              <XCircle color={COLORS.error} size={48} style={styles.dialogStateIcon} />
            )}
            <Text style={styles.dialogTitleText}>{dialog.type === 'success' ? 'Transaction Authorized' : 'Operation Alert'}</Text>
            <Text style={styles.dialogMessageBody}>{dialog.message}</Text>
            <TouchableOpacity 
              style={[styles.dialogCloseButton, { backgroundColor: dialog.type === 'success' ? COLORS.primary : COLORS.textDark }]}
              onPress={() => setDialog({ ...dialog, visible: false })}
            >
              <Text style={styles.dialogCloseText}>Acknowledge</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

// Micro UI component helper
function PlusIconSmall() {
  return (
    <View style={{ width: 12, height: 12, justifyContent: 'center', alignItems: 'center' }}>
      <View style={{ position: 'absolute', width: 8, height: 2, backgroundColor: '#FFF' }} />
      <View style={{ position: 'absolute', width: 2, height: 8, backgroundColor: '#FFF' }} />
    </View>
  );
}

// --- MATERIAL DESIGN 3 DESIGN SHEET ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
    paddingBottom: 40,
  },
  abstractShapeBackground: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
    zIndex: -1,
  },
  abstractShape: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 60,
    opacity: 0.7,
  },
  brandingWrapper: {
    alignItems: 'center',
    marginVertical: 24,
    marginTop: Platform.OS === 'android' ? 32 : 12,
  },
  logoBadgeM3: {
    width: 64,
    height: 64,
    backgroundColor: COLORS.primary,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 4,
  },
  logoBadgeText: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -1,
  },
  brandTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: COLORS.textDark,
    marginTop: 12,
    letterSpacing: -0.5,
  },
  brandSub: {
    fontSize: 13,
    color: COLORS.textMuted,
    marginTop: 2,
    fontWeight: '500',
  },
  animatedScreensContainer: {
    width: '100%',
    minHeight: 520, 
  },
  screenFrame: {
    width: '100%',
  },
  screenHeading: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textDark,
    marginBottom: 4,
  },
  screenSubheading: {
    fontSize: 14,
    color: COLORS.textMuted,
    marginBottom: 24,
    lineHeight: 20,
  },
  avatarUploaderCenter: {
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarCircleFrame: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraIconBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    borderWidth: 2,
    borderColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  inputGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 56,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    paddingHorizontal: 16,
    marginTop: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  inputGroupError: {
    borderColor: COLORS.error,
    borderWidth: 1.5,
  },
  fieldIcon: {
    marginRight: 12,
  },
  fieldInput: {
    flex: 1,
    height: '100%',
    color: COLORS.textDark,
    fontSize: 15,
    fontWeight: '500',
  },
  fieldToggle: {
    padding: 4,
  },
  errorText: {
    color: COLORS.error,
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 12,
    marginTop: 4,
  },
  rowUtilityActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 24,
    paddingHorizontal: 4,
  },
  checkboxTouchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkboxLabel: {
    fontSize: 14,
    color: COLORS.textDark,
    marginLeft: 8,
    fontWeight: '500',
  },
  termsWrapperTouch: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 24,
    paddingHorizontal: 4,
  },
  linkTextAction: {
    color: COLORS.primary,
    fontWeight: '700',
    fontSize: 14,
  },
  primaryActionButton: {
    backgroundColor: COLORS.primary,
    height: 56,
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  actionButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
    marginRight: 6,
  },
  socialDividerSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },
  dividerHairline: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.border,
  },
  dividerTypography: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textMuted,
    marginHorizontal: 16,
    letterSpacing: 1,
  },
  socialFederatedRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  oauthButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '48%',
    height: 48,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
  },
  oauthText: {
    color: COLORS.textDark,
    fontSize: 14,
    fontWeight: '600',
  },
  footerContextLink: {
    alignItems: 'center',
    marginTop: 28,
    marginBottom: 12,
  },
  footerNormalText: {
    fontSize: 14,
    color: COLORS.textMuted,
    fontWeight: '500',
  },
  footerAccentText: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  modalBackdropContext: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  dialogCardStructure: {
    width: '100%',
    backgroundColor: '#FFF',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
  },
  dialogStateIcon: {
    marginBottom: 16,
  },
  dialogTitleText: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textDark,
    marginBottom: 8,
  },
  dialogMessageBody: {
    fontSize: 14,
    color: COLORS.textMuted,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
    paddingHorizontal: 8,
  },
  dialogCloseButton: {
    width: '100%',
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dialogCloseText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '700',
  },
});