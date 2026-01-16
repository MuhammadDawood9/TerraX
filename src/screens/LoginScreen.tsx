import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Image, KeyboardAvoidingView, Platform, ScrollView, StatusBar } from 'react-native';
import { signIn } from '../services/authService';
import { wp, hp, rf, spacing, sizes, safeAreaTop } from '../utils/responsive';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    setLoading(true);
    try {
      await signIn(email, password);
    } catch (error: any) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.logoContainer}>
          <Image source={require('../../assets/logo.png')} style={styles.logo} resizeMode="contain" />
          <Text style={styles.logoText}>TerraX</Text>
        </View>

        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.subtitle}>Log in to continue your journey</Text>

        <View style={styles.formContainer}>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              placeholderTextColor="rgba(255, 255, 255, 0.4)"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              placeholderTextColor="rgba(255, 255, 255, 0.4)"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
          </View>

          <TouchableOpacity style={styles.loginButton} onPress={handleLogin} disabled={loading}>
            <Text style={styles.loginButtonText}>{loading ? 'Logging in...' : 'Log In'}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  scrollContent: { flexGrow: 1, paddingHorizontal: spacing.lg, paddingTop: safeAreaTop + hp(2), paddingBottom: hp(4) },
  logoContainer: { alignItems: 'center', marginBottom: hp(4) },
  logo: { width: sizes.logoSmall, height: sizes.logoSmall, marginBottom: spacing.md },
  logoText: { fontSize: rf(24), fontWeight: 'bold', color: '#FFFFFF', letterSpacing: 2 },
  title: { fontSize: rf(28), fontWeight: 'bold', color: '#FFFFFF', marginBottom: spacing.sm },
  subtitle: { fontSize: rf(14), color: 'rgba(255, 255, 255, 0.6)', marginBottom: hp(4) },
  formContainer: { flex: 1 },
  inputContainer: { marginBottom: spacing.lg },
  label: { fontSize: rf(13), fontWeight: '600', color: '#FFFFFF', marginBottom: spacing.sm },
  input: { backgroundColor: 'rgba(255, 255, 255, 0.05)', borderWidth: 1, borderColor: 'rgba(205, 255, 73, 0.2)', borderRadius: wp(3), padding: spacing.md, fontSize: rf(14), color: '#FFFFFF', height: sizes.inputHeight },
  loginButton: { backgroundColor: '#cdff49', height: sizes.buttonHeight, borderRadius: wp(8), alignItems: 'center', justifyContent: 'center', marginTop: hp(2) },
  loginButtonText: { fontSize: rf(16), fontWeight: 'bold', color: '#000000' },
});
