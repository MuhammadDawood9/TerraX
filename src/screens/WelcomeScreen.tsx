import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Image, StatusBar } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { wp, hp, rf, spacing, sizes, safeAreaTop, safeAreaBottom } from '../utils/responsive';

export default function WelcomeScreen() {
  const navigation = useNavigation();
  
  // Animation values
  const distanceAnim = useRef(new Animated.Value(0)).current;
  const timeAnim = useRef(new Animated.Value(0)).current;
  const heartRateAnim = useRef(new Animated.Value(0)).current;
  const titleAnim = useRef(new Animated.Value(0)).current;
  const buttonAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Stagger animations
    Animated.stagger(200, [
      Animated.spring(distanceAnim, {
        toValue: 1,
        useNativeDriver: true,
        tension: 50,
        friction: 7,
      }),
      Animated.spring(timeAnim, {
        toValue: 1,
        useNativeDriver: true,
        tension: 50,
        friction: 7,
      }),
      Animated.spring(heartRateAnim, {
        toValue: 1,
        useNativeDriver: true,
        tension: 50,
        friction: 7,
      }),
    ]).start();

    // Title and button animations
    Animated.sequence([
      Animated.delay(600),
      Animated.parallel([
        Animated.timing(titleAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(buttonAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, []);

  const handleStartJourney = () => {
    navigation.navigate('AuthChoice' as never);
  };

  const handleLogin = () => {
    navigation.navigate('Login' as never);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      {/* Decorative Stats Cards */}
      <View style={styles.statsContainer}>
        {/* Distance Card */}
        <Animated.View
          style={[
            styles.statCard,
            styles.distanceCard,
            {
              opacity: distanceAnim,
              transform: [
                {
                  translateY: distanceAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [-50, 0],
                  }),
                },
                {
                  scale: distanceAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.8, 1],
                  }),
                },
              ],
            },
          ]}
        >
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>📍</Text>
          </View>
          <Text style={styles.statLabel}>Distance</Text>
          <Text style={styles.statValue}>6.2 km</Text>
        </Animated.View>

        {/* Time Card */}
        <Animated.View
          style={[
            styles.statCard,
            styles.timeCard,
            {
              opacity: timeAnim,
              transform: [
                {
                  translateY: timeAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [-50, 0],
                  }),
                },
                {
                  scale: timeAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.8, 1],
                  }),
                },
              ],
            },
          ]}
        >
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>⏱️</Text>
          </View>
          <Text style={styles.statLabel}>Time</Text>
          <Text style={styles.statValue}>2:56:32</Text>
        </Animated.View>

        {/* Heart Rate Card */}
        <Animated.View
          style={[
            styles.statCard,
            styles.heartRateCard,
            {
              opacity: heartRateAnim,
              transform: [
                {
                  translateY: heartRateAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [-50, 0],
                  }),
                },
                {
                  scale: heartRateAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.8, 1],
                  }),
                },
              ],
            },
          ]}
        >
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>💚</Text>
          </View>
          <Text style={styles.statLabel}>Heart Rate</Text>
          <Text style={styles.statValue}>108 bpm</Text>
          <Text style={styles.statChange}>↑ 13.26 vs prev week</Text>
        </Animated.View>
      </View>

      {/* Logo and Title */}
      <Animated.View
        style={[
          styles.contentContainer,
          {
            opacity: titleAnim,
            transform: [
              {
                translateY: titleAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [30, 0],
                }),
              },
            ],
          },
        ]}
      >
        {/* Logo */}
        <View style={styles.logoContainer}>
          <Image
            source={require('../../assets/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.logoText}>TerraX</Text>
        </View>

        <Text style={styles.title}>Take Control of City</Text>
        <Text style={styles.title}>Running Journey</Text>

        <Text style={styles.subtitle}>
          Capture zones, Challenge friends, and Conquer{'\n'}
          Lahore one stride at a time.
        </Text>
      </Animated.View>

      {/* Buttons */}
      <Animated.View
        style={[
          styles.buttonContainer,
          {
            opacity: buttonAnim,
            transform: [
              {
                translateY: buttonAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [30, 0],
                }),
              },
            ],
          },
        ]}
      >
        <TouchableOpacity style={styles.startButton} onPress={handleStartJourney}>
          <Text style={styles.startButtonText}>Start Journey</Text>
        </TouchableOpacity>

        <View style={styles.loginContainer}>
          <Text style={styles.loginText}>Already have an account? </Text>
          <TouchableOpacity onPress={handleLogin}>
            <Text style={styles.loginLink}>Log In</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    paddingHorizontal: spacing.lg,
  },
  statsContainer: {
    marginTop: safeAreaTop + hp(2),
    marginBottom: hp(3),
  },
  statCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: wp(4),
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: 'rgba(205, 255, 73, 0.1)',
  },
  distanceCard: {
    width: wp(32),
    marginLeft: spacing.md,
  },
  timeCard: {
    width: wp(37),
    alignSelf: 'flex-end',
    marginRight: spacing.md,
  },
  heartRateCard: {
    width: wp(48),
    alignSelf: 'center',
  },
  iconContainer: {
    width: wp(10),
    height: wp(10),
    borderRadius: wp(3),
    backgroundColor: 'rgba(205, 255, 73, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  icon: {
    fontSize: rf(20),
  },
  statLabel: {
    fontSize: rf(11),
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: spacing.xs,
  },
  statValue: {
    fontSize: rf(18),
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  statChange: {
    fontSize: rf(10),
    color: '#cdff49',
    marginTop: spacing.xs,
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
  },
  logoContainer: {
    marginBottom: hp(4),
    alignItems: 'center',
  },
  logo: {
    width: sizes.logoMedium,
    height: sizes.logoMedium,
    marginBottom: spacing.md,
  },
  logoText: {
    fontSize: rf(32),
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 2,
  },
  title: {
    fontSize: rf(28),
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: rf(36),
  },
  subtitle: {
    fontSize: rf(13),
    color: 'rgba(255, 255, 255, 0.6)',
    textAlign: 'center',
    marginTop: spacing.md,
    lineHeight: rf(20),
    paddingHorizontal: spacing.md,
  },
  buttonContainer: {
    paddingBottom: safeAreaBottom + hp(2),
    paddingHorizontal: spacing.md,
    width: '100%',
  },
  startButton: {
    backgroundColor: '#cdff49',
    height: sizes.buttonHeight,
    borderRadius: wp(8),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  startButtonText: {
    fontSize: rf(16),
    fontWeight: 'bold',
    color: '#000000',
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginText: {
    fontSize: rf(13),
    color: 'rgba(255, 255, 255, 0.6)',
  },
  loginLink: {
    fontSize: rf(13),
    fontWeight: 'bold',
    color: '#cdff49',
  },
});
