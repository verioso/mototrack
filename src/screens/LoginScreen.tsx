import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, KeyboardAvoidingView, Platform,
  TouchableOpacity, ScrollView, StatusBar, TextInput,
  ActivityIndicator, Animated,
} from 'react-native';
import { useTheme, useAuth } from '../hooks';

interface LoginScreenProps {
  onLoginSuccess?: () => void;
  navigation?: any;
}

// ── Floating label input ──────────────────────────────────────────────────────
const FInput: React.FC<{
  label: string; value: string; onChange: (v: string) => void;
  secure?: boolean; keyboard?: any; capitalize?: any;
  editable?: boolean; right?: React.ReactNode; hasError?: boolean; theme: any;
}> = ({ label, value, onChange, secure, keyboard, capitalize, editable = true, right, hasError, theme }) => {
  const [focused, setFocused] = useState(false);
  const anim = useRef(new Animated.Value(value ? 1 : 0)).current;
  const run = (to: number) => Animated.timing(anim, { toValue: to, duration: 160, useNativeDriver: false }).start();

  const top   = anim.interpolate({ inputRange: [0, 1], outputRange: [14, -9] });
  const fsize = anim.interpolate({ inputRange: [0, 1], outputRange: [15, 11] });
  const fclr  = anim.interpolate({ inputRange: [0, 1],
    outputRange: [theme.textTertiary, focused ? theme.primary : theme.textSecondary] });
  const border = hasError ? theme.error : focused ? theme.primary : theme.border;

  return (
    <View style={[fi.wrap, { borderColor: border, backgroundColor: theme.surface }]}>
      {focused && <View style={[fi.glow, { borderColor: theme.primary, shadowColor: theme.primary }]} />}
      <Animated.Text style={[fi.label, { top, fontSize: fsize, color: fclr, backgroundColor: theme.surface }]}>
        {label}
      </Animated.Text>
      <View style={fi.row}>
        <TextInput
          style={[fi.input, { color: theme.text }]}
          value={value} onChangeText={onChange}
          onFocus={() => { setFocused(true); run(1); }}
          onBlur={() => { setFocused(false); if (!value) run(0); }}
          secureTextEntry={secure} keyboardType={keyboard}
          autoCapitalize={capitalize || 'none'}
          editable={editable} placeholder=" " placeholderTextColor="transparent"
        />
        {right}
      </View>
    </View>
  );
};

const fi = StyleSheet.create({
  wrap: { borderWidth: 1.5, borderRadius: 14, paddingHorizontal: 16,
    paddingTop: 20, paddingBottom: 8, marginBottom: 16, position: 'relative' },
  glow: { position: 'absolute', inset: -1, borderRadius: 15, borderWidth: 1.5,
    shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 0 },
  label: { position: 'absolute', left: 15, fontWeight: '500', zIndex: 2, paddingHorizontal: 3 },
  row: { flexDirection: 'row', alignItems: 'center' },
  input: { flex: 1, fontSize: 15, fontWeight: '500', paddingVertical: 4, paddingRight: 4 },
});

// ── Eye toggle ───────────────────────────────────────────────────────────────
const Eye: React.FC<{ show: boolean; onToggle: () => void; color: string }> = ({ show, onToggle, color }) => (
  <TouchableOpacity onPress={onToggle} style={{ padding: 4 }}>
    <Text style={{ fontSize: 16, color }}>{show ? '🙈' : '👁️'}</Text>
  </TouchableOpacity>
);

// ── Password strength bar ────────────────────────────────────────────────────
const StrengthBar: React.FC<{ pw: string; theme: any }> = ({ pw, theme }) => {
  if (!pw) return null;
  const s = (pw.length >= 6 ? 1 : 0) + (pw.length >= 10 ? 1 : 0)
    + (/[A-Z]/.test(pw) ? 1 : 0) + (/[0-9]/.test(pw) ? 1 : 0) + (/[^A-Za-z0-9]/.test(pw) ? 1 : 0);
  const lvl = [
    { l: 'Weak',       c: '#EF4444', n: 1 },
    { l: 'Fair',       c: '#F97316', n: 2 },
    { l: 'Good',       c: '#F59E0B', n: 3 },
    { l: 'Strong',     c: '#10B981', n: 4 },
    { l: 'Very strong',c: '#06B6D4', n: 5 },
  ][Math.min(Math.max(s - 1, 0), 4)];
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 14 }}>
      {[0,1,2,3,4].map(i => (
        <View key={i} style={{ flex: 1, height: 3, borderRadius: 2,
          backgroundColor: i < lvl.n ? lvl.c : theme.border, opacity: i < lvl.n ? 1 : 0.35 }} />
      ))}
      <Text style={{ fontSize: 10, fontWeight: '700', color: lvl.c, minWidth: 58, textAlign: 'right' }}>{lvl.l}</Text>
    </View>
  );
};

// ── Main export ──────────────────────────────────────────────────────────────
export const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess, navigation }) => {
  const { theme, isDarkMode } = useTheme();
  const { login } = useAuth();

  // tab: 'login' | 'register'
  const [tab, setTab] = useState<'login' | 'register'>('login');

  // login fields
  const [username, setUsername]   = useState('');
  const [password, setPassword]   = useState('');
  const [showPw,   setShowPw]     = useState(false);
  const [loginErr, setLoginErr]   = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  // register fields
  const [fullname,  setFullname]  = useState('');
  const [regUser,   setRegUser]   = useState('');
  const [regEmail,  setRegEmail]  = useState('');
  const [regPw,     setRegPw]     = useState('');
  const [regPwConf, setRegPwConf] = useState('');
  const [showRegPw, setShowRegPw] = useState(false);
  const [showConf,  setShowConf]  = useState(false);
  const [regErrors, setRegErrors] = useState<Record<string,string>>({});
  const [regGlobal, setRegGlobal] = useState('');
  const [regLoading, setRegLoading] = useState(false);

  const DARK = isDarkMode;
  const BG      = DARK ? '#0D1117' : '#F0F6FF';
  const CARD    = DARK ? '#161B27' : '#FFFFFF';
  const ACCENT  = '#3B82F6';
  const ACCENT2 = '#6366F1';

  // animated tab indicator
  const tabAnim = useRef(new Animated.Value(0)).current;
  const switchTab = (t: 'login' | 'register') => {
    setTab(t);
    Animated.spring(tabAnim, { toValue: t === 'login' ? 0 : 1, useNativeDriver: false, tension: 60, friction: 10 }).start();
  };
  const indicatorLeft = tabAnim.interpolate({ inputRange: [0, 1], outputRange: ['0%', '50%'] });

  const handleLogin = async () => {
    if (!username.trim() || !password) { setLoginErr('Please fill in all fields'); return; }
    setLoginErr(''); setLoginLoading(true);
    try {
      await login({ username: username.trim(), password });
      if (onLoginSuccess) onLoginSuccess();
    } catch (e: any) {
      setLoginErr(e?.message || 'Cannot connect. Check your server.');
    } finally { setLoginLoading(false); }
  };

  const handleRegister = async () => {
    const { authService } = await import('../services');
    const { validateEmail, validatePassword } = await import('../utils/formatters');
    const e: Record<string,string> = {};
    if (!fullname.trim())               e.fullname = 'Full name is required';
    if (!regUser.trim())                e.regUser  = 'Username is required';
    else if (regUser.trim().length < 3) e.regUser  = 'Min. 3 characters';
    if (!regEmail.trim())               e.regEmail = 'Email is required';
    else if (!validateEmail(regEmail))  e.regEmail = 'Invalid email';
    if (!regPw)                         e.regPw    = 'Password is required';
    else if (!validatePassword(regPw))  e.regPw    = 'Min. 6 characters';
    if (!regPwConf)                     e.regPwConf= 'Please confirm password';
    else if (regPw !== regPwConf)       e.regPwConf= 'Passwords do not match';
    setRegErrors(e);
    if (Object.keys(e).length) return;
    setRegGlobal(''); setRegLoading(true);
    try {
      const res = await authService.register({
        fullname: fullname.trim(), username: regUser.trim(),
        email: regEmail.trim(), password: regPw,
      });
      if (res.success) {
        await login({ username: regUser.trim(), password: regPw });
        if (onLoginSuccess) onLoginSuccess();
      } else { setRegGlobal(res.message || 'Registration failed'); }
    } catch { setRegGlobal('Cannot connect. Check your server.'); }
    finally { setRegLoading(false); }
  };

  const ErrBox = ({ msg }: { msg: string }) => msg ? (
    <View style={[s.errBox, { backgroundColor: DARK ? '#2D1515' : '#FEF2F2',
      borderColor: DARK ? '#7F1D1D' : '#FECACA' }]}>
      <View style={s.errDot} /><Text style={[s.errTxt, { color: theme.error }]}>{msg}</Text>
    </View>
  ) : null;

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={[s.root, { backgroundColor: BG }]}>
      <StatusBar barStyle={DARK ? 'light-content' : 'dark-content'} backgroundColor={BG} />

      {/* Decorative blobs */}
      <View style={[s.blob1, { backgroundColor: DARK ? 'rgba(59,130,246,0.09)' : 'rgba(37,99,235,0.08)' }]} />
      <View style={[s.blob2, { backgroundColor: DARK ? 'rgba(99,102,241,0.07)' : 'rgba(99,102,241,0.06)' }]} />
      <View style={[s.blob3, { backgroundColor: DARK ? 'rgba(16,185,129,0.05)' : 'rgba(16,185,129,0.04)' }]} />

      <ScrollView contentContainerStyle={s.scroll} keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>

        {/* ── Brand header ── */}
        <View style={s.brand}>
          <View style={[s.logoRing, { borderColor: ACCENT, shadowColor: ACCENT }]}>
            <View style={[s.logoBg, { backgroundColor: ACCENT }]}>
              <Text style={s.logoEmoji}>🏍️</Text>
            </View>
          </View>
          <Text style={[s.appName, { color: theme.text }]}>MotoTrack</Text>
          <Text style={[s.appSub, { color: theme.textSecondary }]}>Smart expense tracking for riders</Text>
        </View>

        {/* ── Card ── */}
        <View style={[s.card, { backgroundColor: CARD,
          shadowColor: DARK ? '#000' : '#1E40AF' }]}>

          {/* Tab switcher */}
          <View style={[s.tabs, { backgroundColor: DARK ? '#1E2535' : '#F1F5FB' }]}>
            <Animated.View style={[s.tabIndicator, { left: indicatorLeft,
              backgroundColor: ACCENT, shadowColor: ACCENT }]} />
            <TouchableOpacity style={s.tabBtn} onPress={() => switchTab('login')} activeOpacity={0.8}>
              <Text style={[s.tabLabel, { color: tab === 'login' ? '#fff' : theme.textSecondary }]}>
                Sign In
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={s.tabBtn} onPress={() => switchTab('register')} activeOpacity={0.8}>
              <Text style={[s.tabLabel, { color: tab === 'register' ? '#fff' : theme.textSecondary }]}>
                Register
              </Text>
            </TouchableOpacity>
          </View>

          {/* ── LOGIN PANEL ── */}
          {tab === 'login' && (
            <View style={s.panel}>
              <Text style={[s.panelTitle, { color: theme.text }]}>Welcome back</Text>
              <Text style={[s.panelSub, { color: theme.textSecondary }]}>Sign in to continue</Text>

              <ErrBox msg={loginErr} />

              <FInput label="Username" value={username} onChange={setUsername}
                editable={!loginLoading} hasError={!!loginErr && !username} theme={theme} />
              <FInput label="Password" value={password} onChange={setPassword}
                secure={!showPw} editable={!loginLoading}
                hasError={!!loginErr && !password} theme={theme}
                right={<Eye show={showPw} onToggle={() => setShowPw(v => !v)} color={theme.textTertiary} />} />

              <TouchableOpacity style={s.forgotRow} activeOpacity={0.7}>
                <Text style={[s.forgotTxt, { color: ACCENT }]}>Forgot password?</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[s.btn, { backgroundColor: ACCENT, shadowColor: ACCENT },
                  loginLoading && s.btnDim]}
                onPress={handleLogin} disabled={loginLoading} activeOpacity={0.87}>
                {loginLoading
                  ? <ActivityIndicator color="#fff" size="small" />
                  : <><Text style={s.btnTxt}>Sign In</Text><Text style={s.btnArrow}>→</Text></>}
              </TouchableOpacity>

              <View style={[s.demoChip, { backgroundColor: DARK ? '#1E2535' : '#EFF6FF',
                borderColor: DARK ? '#252D40' : '#BFDBFE' }]}>
                <View style={[s.demoDot, { backgroundColor: ACCENT }]} />
                <Text style={[s.demoTxt, { color: theme.textSecondary }]}>Demo: </Text>
                <Text style={[s.demoVal, { color: theme.text }]}>demo</Text>
                <Text style={[s.demoTxt, { color: theme.textSecondary }]}> / </Text>
                <Text style={[s.demoVal, { color: theme.text }]}>password123</Text>
              </View>

              <View style={s.switchRow}>
                <Text style={[s.switchTxt, { color: theme.textSecondary }]}>No account? </Text>
                <TouchableOpacity onPress={() => switchTab('register')}>
                  <Text style={[s.switchLink, { color: ACCENT }]}>Create one</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          {/* ── REGISTER PANEL ── */}
          {tab === 'register' && (
            <View style={s.panel}>
              <Text style={[s.panelTitle, { color: theme.text }]}>Create account</Text>
              <Text style={[s.panelSub, { color: theme.textSecondary }]}>Fill in your details below</Text>

              <ErrBox msg={regGlobal} />

              <FInput label="Full Name" value={fullname} onChange={setFullname}
                capitalize="words" editable={!regLoading}
                hasError={!!regErrors.fullname} theme={theme} />
              {regErrors.fullname && <Text style={[s.fieldErr,{color:theme.error}]}>{regErrors.fullname}</Text>}

              <FInput label="Username" value={regUser} onChange={setRegUser}
                editable={!regLoading} hasError={!!regErrors.regUser} theme={theme} />
              {regErrors.regUser && <Text style={[s.fieldErr,{color:theme.error}]}>{regErrors.regUser}</Text>}

              <FInput label="Email Address" value={regEmail} onChange={setRegEmail}
                keyboard="email-address" editable={!regLoading}
                hasError={!!regErrors.regEmail} theme={theme} />
              {regErrors.regEmail && <Text style={[s.fieldErr,{color:theme.error}]}>{regErrors.regEmail}</Text>}

              <FInput label="Password" value={regPw} onChange={setRegPw}
                secure={!showRegPw} editable={!regLoading}
                hasError={!!regErrors.regPw} theme={theme}
                right={<Eye show={showRegPw} onToggle={() => setShowRegPw(v=>!v)} color={theme.textTertiary} />} />
              {regErrors.regPw && <Text style={[s.fieldErr,{color:theme.error}]}>{regErrors.regPw}</Text>}
              <StrengthBar pw={regPw} theme={theme} />

              <FInput label="Confirm Password" value={regPwConf} onChange={setRegPwConf}
                secure={!showConf} editable={!regLoading}
                hasError={!!regErrors.regPwConf} theme={theme}
                right={regPwConf && regPwConf === regPw
                  ? <Text style={{fontSize:15}}>✅</Text>
                  : <Eye show={showConf} onToggle={() => setShowConf(v=>!v)} color={theme.textTertiary} />} />
              {regErrors.regPwConf && <Text style={[s.fieldErr,{color:theme.error}]}>{regErrors.regPwConf}</Text>}

              <TouchableOpacity
                style={[s.btn, { backgroundColor: ACCENT, shadowColor: ACCENT },
                  regLoading && s.btnDim]}
                onPress={handleRegister} disabled={regLoading} activeOpacity={0.87}>
                {regLoading
                  ? <ActivityIndicator color="#fff" size="small" />
                  : <><Text style={s.btnTxt}>Create Account</Text><Text style={s.btnArrow}>→</Text></>}
              </TouchableOpacity>

              <View style={s.switchRow}>
                <Text style={[s.switchTxt, { color: theme.textSecondary }]}>Have an account? </Text>
                <TouchableOpacity onPress={() => switchTab('login')}>
                  <Text style={[s.switchLink, { color: ACCENT }]}>Sign in</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const s = StyleSheet.create({
  root: { flex: 1 },
  blob1: { position:'absolute', top:-100, right:-90, width:300, height:300, borderRadius:150 },
  blob2: { position:'absolute', top:200, left:-110, width:260, height:260, borderRadius:130 },
  blob3: { position:'absolute', bottom:60, right:-60, width:200, height:200, borderRadius:100 },
  scroll: { flexGrow:1, paddingHorizontal:24, paddingTop:56, paddingBottom:48 },

  /* Brand */
  brand: { alignItems:'center', marginBottom:36 },
  logoRing: { width:88, height:88, borderRadius:44, borderWidth:1.5,
    alignItems:'center', justifyContent:'center', marginBottom:16,
    shadowOffset:{width:0,height:0}, shadowOpacity:0.45, shadowRadius:18, elevation:8 },
  logoBg: { width:70, height:70, borderRadius:35, alignItems:'center', justifyContent:'center' },
  logoEmoji: { fontSize:36 },
  appName: { fontSize:32, fontWeight:'800', letterSpacing:0.4, marginBottom:6 },
  appSub:  { fontSize:13, letterSpacing:0.2 },

  /* Card */
  card: { borderRadius:28, overflow:'hidden',
    shadowOffset:{width:0,height:10}, shadowOpacity:0.13, shadowRadius:28, elevation:12 },

  /* Tabs */
  tabs: { flexDirection:'row', margin:20, borderRadius:14, height:46, position:'relative', overflow:'hidden' },
  tabIndicator: { position:'absolute', top:4, bottom:4, width:'50%', borderRadius:11,
    shadowOffset:{width:0,height:2}, shadowOpacity:0.4, shadowRadius:8, elevation:4 },
  tabBtn: { flex:1, justifyContent:'center', alignItems:'center', zIndex:1 },
  tabLabel: { fontSize:14, fontWeight:'700', letterSpacing:0.2 },

  /* Panel */
  panel: { paddingHorizontal:24, paddingBottom:28 },
  panelTitle: { fontSize:22, fontWeight:'700', marginBottom:4 },
  panelSub:   { fontSize:13, marginBottom:24 },

  /* Error */
  errBox: { flexDirection:'row', alignItems:'center', borderWidth:1, borderRadius:12,
    paddingHorizontal:14, paddingVertical:11, marginBottom:18, gap:10 },
  errDot: { width:6, height:6, borderRadius:3, backgroundColor:'#EF4444' },
  errTxt: { fontSize:13, flex:1, fontWeight:'500' },
  fieldErr: { fontSize:11, marginTop:-10, marginBottom:10, marginLeft:4, fontWeight:'500' },

  /* Forgot */
  forgotRow: { alignSelf:'flex-end', marginTop:-8, marginBottom:20 },
  forgotTxt: { fontSize:13, fontWeight:'600' },

  /* Button */
  btn: { flexDirection:'row', alignItems:'center', justifyContent:'center',
    borderRadius:14, paddingVertical:16, gap:8,
    shadowOffset:{width:0,height:4}, shadowOpacity:0.45, shadowRadius:12, elevation:8 },
  btnDim: { opacity:0.65, shadowOpacity:0 },
  btnTxt: { color:'#fff', fontSize:16, fontWeight:'700', letterSpacing:0.3 },
  btnArrow: { color:'#fff', fontSize:18, fontWeight:'700' },

  /* Demo */
  demoChip: { flexDirection:'row', alignItems:'center', flexWrap:'wrap',
    borderWidth:1, borderRadius:10, paddingHorizontal:12, paddingVertical:9,
    marginTop:18, gap:2 },
  demoDot: { width:6, height:6, borderRadius:3, marginRight:5 },
  demoTxt: { fontSize:11 },
  demoVal: { fontSize:11, fontWeight:'700' },

  /* Switch */
  switchRow: { flexDirection:'row', justifyContent:'center', alignItems:'center', marginTop:18 },
  switchTxt:  { fontSize:14 },
  switchLink: { fontSize:14, fontWeight:'700' },
});
