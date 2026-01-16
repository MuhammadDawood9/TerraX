import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

interface LegalScreenProps {
  route: {
    params: {
      type: 'privacy' | 'terms';
    };
  };
  navigation: any;
}

export default function LegalScreen({ route, navigation }: LegalScreenProps) {
  const { type } = route.params;
  const isPrivacy = type === 'privacy';

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>
          {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
        </Text>
        <View style={styles.placeholder} />
      </View>

      {/* Content */}
      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        <Text style={styles.lastUpdated}>Last Updated: December 3, 2024</Text>

        {isPrivacy ? <PrivacyContent /> : <TermsContent />}
      </ScrollView>
    </View>
  );
}

function PrivacyContent() {
  return (
    <>
      <Text style={styles.sectionTitle}>Introduction</Text>
      <Text style={styles.paragraph}>
        Welcome to TerraX. We are committed to protecting your privacy and ensuring you have a positive experience on our mobile application.
      </Text>

      <Text style={styles.sectionTitle}>1. Information We Collect</Text>
      <Text style={styles.subTitle}>Personal Information</Text>
      <Text style={styles.paragraph}>
        • Email address{'\n'}
        • Display name{'\n'}
        • Password (encrypted){'\n'}
        • Profile picture (optional)
      </Text>

      <Text style={styles.subTitle}>Location Data</Text>
      <Text style={styles.paragraph}>
        • GPS coordinates during runs{'\n'}
        • Route information{'\n'}
        • Zone captures{'\n'}
        • Timestamps
      </Text>
      <Text style={styles.highlight}>
        ⚠️ Location data is collected only when you actively start a run.
      </Text>

      <Text style={styles.subTitle}>Fitness Data</Text>
      <Text style={styles.paragraph}>
        • Run statistics (distance, duration, pace){'\n'}
        • Calories burned{'\n'}
        • Run history{'\n'}
        • Achievement progress
      </Text>

      <Text style={styles.sectionTitle}>2. How We Use Your Information</Text>
      <Text style={styles.paragraph}>
        • Create and manage your account{'\n'}
        • Track runs and calculate statistics{'\n'}
        • Determine zone captures{'\n'}
        • Display leaderboard rankings{'\n'}
        • Award badges and achievements{'\n'}
        • Improve our services{'\n'}
        • Ensure security and prevent cheating
      </Text>

      <Text style={styles.sectionTitle}>3. How We Share Your Information</Text>
      <Text style={styles.subTitle}>Public Information</Text>
      <Text style={styles.paragraph}>
        The following is visible to all users:{'\n'}
        • Display name{'\n'}
        • Total zones captured{'\n'}
        • Total distance run{'\n'}
        • Leaderboard ranking{'\n'}
        • Badges and achievements
      </Text>

      <Text style={styles.subTitle}>Service Providers</Text>
      <Text style={styles.paragraph}>
        • Firebase (Google) - Backend infrastructure{'\n'}
        • MapLibre - Map rendering (open-source){'\n'}
        • OpenStreetMap - Map tiles
      </Text>

      <Text style={styles.highlight}>
        ✅ We never sell your personal information.
      </Text>

      <Text style={styles.sectionTitle}>4. Your Privacy Rights</Text>
      <Text style={styles.paragraph}>
        • Access your data (Profile screen){'\n'}
        • Correct your data (Edit Profile){'\n'}
        • Delete your data (Delete Account){'\n'}
        • Export your data (contact us){'\n'}
        • Opt-out of notifications (Settings)
      </Text>

      <Text style={styles.sectionTitle}>5. Data Security</Text>
      <Text style={styles.paragraph}>
        • Encrypted data transmission (HTTPS/TLS){'\n'}
        • Secure Firebase Authentication{'\n'}
        • Server-side validation{'\n'}
        • Regular backups{'\n'}
        • Security monitoring
      </Text>

      <Text style={styles.sectionTitle}>6. Children's Privacy</Text>
      <Text style={styles.paragraph}>
        TerraX is not intended for children under 13. We do not knowingly collect data from children under 13.
      </Text>

      <Text style={styles.sectionTitle}>Contact Us</Text>
      <Text style={styles.paragraph}>
        Email: privacy@terrax.app{'\n'}
        Support: support@terrax.app{'\n'}
        Website: https://terrax.app/privacy
      </Text>

      <Text style={styles.summary}>
        📋 Summary: We collect location and fitness data to make the app work. We share public stats with other users. We never sell your data. You can delete your account anytime.
      </Text>
    </>
  );
}

function TermsContent() {
  return (
    <>
      <Text style={styles.sectionTitle}>Agreement to Terms</Text>
      <Text style={styles.paragraph}>
        By using TerraX, you agree to be bound by these Terms of Service. If you do not agree, do not use the app.
      </Text>

      <Text style={styles.sectionTitle}>1. Description of Service</Text>
      <Text style={styles.paragraph}>
        TerraX is a gamified fitness app that:{'\n'}
        • Tracks your runs using GPS{'\n'}
        • Divides cities into 100m x 100m zones{'\n'}
        • Allows you to capture zones by running{'\n'}
        • Provides leaderboards and challenges{'\n'}
        • Tracks fitness statistics
      </Text>

      <Text style={styles.sectionTitle}>2. Account Registration</Text>
      <Text style={styles.paragraph}>
        You must:{'\n'}
        • Provide accurate information{'\n'}
        • Be at least 13 years old{'\n'}
        • Keep your password secure{'\n'}
        • Not share your account
      </Text>

      <Text style={styles.sectionTitle}>3. User Conduct</Text>
      <Text style={styles.subTitle}>You Must NOT:</Text>
      <Text style={styles.paragraph}>
        • Cheat or fake GPS data{'\n'}
        • Use GPS spoofing apps{'\n'}
        • Use vehicles to capture zones{'\n'}
        • Create multiple accounts{'\n'}
        • Harass other users{'\n'}
        • Trespass on private property{'\n'}
        • Violate traffic laws
      </Text>

      <Text style={styles.highlight}>
        ⚠️ Cheaters will be permanently banned.
      </Text>

      <Text style={styles.sectionTitle}>4. Zone Ownership</Text>
      <Text style={styles.paragraph}>
        • Zones can be captured by any user{'\n'}
        • Ownership is not permanent{'\n'}
        • Other users can recapture your zones{'\n'}
        • Zone ownership is for game purposes only{'\n'}
        • No real-world property rights granted
      </Text>

      <Text style={styles.sectionTitle}>5. Safety Responsibility</Text>
      <Text style={styles.paragraph}>
        You agree to:{'\n'}
        • Pay attention to your surroundings{'\n'}
        • Follow traffic laws{'\n'}
        • Avoid dangerous areas{'\n'}
        • Use the app safely
      </Text>

      <Text style={styles.highlight}>
        ⚠️ Do not use TerraX while driving!
      </Text>

      <Text style={styles.sectionTitle}>6. Disclaimers</Text>
      <Text style={styles.paragraph}>
        • Service provided "AS IS"{'\n'}
        • No warranties of any kind{'\n'}
        • Not medical advice{'\n'}
        • GPS accuracy may vary{'\n'}
        • We're not liable for injuries
      </Text>

      <Text style={styles.sectionTitle}>7. Limitation of Liability</Text>
      <Text style={styles.paragraph}>
        Our maximum liability is limited to $100 USD or the amount you paid us in the last 12 months, whichever is greater.
      </Text>

      <Text style={styles.sectionTitle}>8. Termination</Text>
      <Text style={styles.paragraph}>
        We may terminate your account if you:{'\n'}
        • Violate these Terms{'\n'}
        • Engage in cheating{'\n'}
        • Abuse other users{'\n'}
        • Engage in illegal activities
      </Text>

      <Text style={styles.sectionTitle}>Contact Us</Text>
      <Text style={styles.paragraph}>
        Email: legal@terrax.app{'\n'}
        Support: support@terrax.app{'\n'}
        Website: https://terrax.app/terms
      </Text>

      <Text style={styles.summary}>
        📋 Summary: Use TerraX fairly and safely. Don't cheat. Don't harass others. We can ban violators. Use at your own risk. No warranties provided.
      </Text>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 15,
    backgroundColor: '#1a1a1a',
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#2a2a2a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    fontSize: 24,
    color: '#FFFFFF',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  lastUpdated: {
    fontSize: 12,
    color: '#999',
    marginBottom: 20,
    fontStyle: 'italic',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#cdff49',
    marginTop: 20,
    marginBottom: 10,
  },
  subTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginTop: 15,
    marginBottom: 8,
  },
  paragraph: {
    fontSize: 14,
    color: '#CCCCCC',
    lineHeight: 22,
    marginBottom: 10,
  },
  highlight: {
    fontSize: 14,
    color: '#cdff49',
    backgroundColor: '#2a2a2a',
    padding: 12,
    borderRadius: 8,
    marginVertical: 10,
    lineHeight: 20,
  },
  summary: {
    fontSize: 14,
    color: '#FFFFFF',
    backgroundColor: '#1a4d1a',
    padding: 15,
    borderRadius: 8,
    marginTop: 20,
    lineHeight: 22,
    borderWidth: 1,
    borderColor: '#cdff49',
  },
});
