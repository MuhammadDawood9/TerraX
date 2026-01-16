import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Image, KeyboardAvoidingView, Platform, ScrollView, StatusBar } from 'react-native';
import { signUp } from '../services/authService';
import { wp, hp, rf, spacing, sizes, safeAreaTop } from '../utils/responsive';

export default function SignUpScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [city, setCity] = useState('Lahore');
  const [loading, setLoading] = useState(false);

  const handleSignUp = async () => {
    if (!name || !email || !password) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      await signUp(email, password, name, city);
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

        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>Start your journey in Lahore</Text>

        <View style={styles.formContainer}>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Name</Text>
            <TextInput style={styles.input} placeholder="Enter your name" placeholderTextColor="rgba(255, 255, 255, 0.4)" value={name} onChangeText={setName} />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Email</Text>
            <TextInput style={styles.input} placeholder="Enter your email" placeholderTextColor="rgba(255, 255, 255, 0.4)" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Password</Text>
            <TextInput style={styles.input} placeholder="Create a password (min 6 characters)" placeholderTextColor="rgba(255, 255, 255, 0.4)" value={password} onChangeText={setPassword} secureTextEntry />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>City</Text>
            <TextInput style={styles.input} placeholder="Your city" placeholderTextColor="rgba(255, 255, 255, 0.4)" value={city} onChangeText={setCity} />
          </View>

          <TouchableOpacity style={styles.signUpButton} onPress={handleSignUp} disabled={loading}>
            <Text style={styles.signUpButtonText}>{loading ? 'Creating Account...' : 'Create Account'}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  scrollContent: { flexGrow: 1, paddingHorizontal: spacing.lg, paddingTop: safeAreaTop + hp(2), paddingBottom: hp(4) },
  logoContainer: { alignItems: 'center', marginBottom: hp(3) },
  logo: { width: sizes.logoSmall, height: sizes.logoSmall, marginBottom: spacing.md },
  logoText: { fontSize: rf(24), fontWeight: 'bold', color: '#FFFFFF', letterSpacing: 2 },
  title: { fontSize: rf(28), fontWeight: 'bold', color: '#FFFFFF', marginBottom: spacing.sm },
  subtitle: { fontSize: rf(14), color: 'rgba(255, 255, 255, 0.6)', marginBottom: hp(3) },
  formContainer: { flex: 1 },
  inputContainer: { marginBottom: spacing.md },
  label: { fontSize: rf(13), fontWeight: '600', color: '#FFFFFF', marginBottom: spacing.sm },
  input: { backgroundColor: 'rgba(255, 255, 255, 0.05)', borderWidth: 1, borderColor: 'rgba(205, 255, 73, 0.2)', borderRadius: wp(3), padding: spacing.md, fontSize: rf(14), color: '#FFFFFF', height: sizes.inputHeight },
  signUpButton: { backgroundColor: '#cdff49', height: sizes.buttonHeight, borderRadius: wp(8), alignItems: 'center', justifyContent: 'center', marginTop: hp(2) },
  signUpButtonText: { fontSize: rf(16), fontWeight: 'bold', color: '#000000' },
});
