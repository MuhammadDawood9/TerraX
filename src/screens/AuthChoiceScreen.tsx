import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, StatusBar } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { wp, hp, rf, spacing, sizes, safeAreaTop, safeAreaBottom } from '../utils/responsive';

export default function AuthChoiceScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <Image
            source={require('../../assets/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.logoText}>TerraX</Text>
        </View>

        <Text style={styles.title}>Welcome to TerraX</Text>
        <Text style={styles.subtitle}>
          Choose how you'd like to continue
        </Text>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => navigation.navigate('SignUp' as never)}
          >
            <Text style={styles.primaryButtonText}>Create Account</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => navigation.navigate('Login' as never)}
          >
            <Text style={styles.secondaryButtonText}>Log In</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    paddingHorizontal: spacing.lg,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    marginBottom: hp(5),
    alignItems: 'center',
  },
  logo: {
    width: sizes.logoLarge,
    height: sizes.logoLarge,
    marginBottom: spacing.lg,
  },
  logoText: {
    fontSize: rf(40),
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 2,
  },
  title: {
    fontSize: rf(24),
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: rf(14),
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: hp(8),
  },
  buttonContainer: {
    width: '100%',
  },
  primaryButton: {
    backgroundColor: '#cdff49',
    height: sizes.buttonHeight,
    borderRadius: wp(8),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  primaryButtonText: {
    fontSize: rf(16),
    fontWeight: 'bold',
    color: '#000000',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    height: sizes.buttonHeight,
    borderRadius: wp(8),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#cdff49',
  },
  secondaryButtonText: {
    fontSize: rf(16),
    fontWeight: 'bold',
    color: '#cdff49',
  },
});
