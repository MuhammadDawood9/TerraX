# Legal Documents Implementation Guide

## ✅ What's Been Created

### 1. Privacy Policy (`PRIVACY_POLICY.md`)
Comprehensive privacy policy covering:
- What data we collect (GPS, email, fitness data)
- How we use it (zone capturing, leaderboards)
- Who we share with (Firebase, other users)
- User rights (access, delete, export)
- Security measures
- GDPR/CCPA compliance
- Contact information

### 2. Terms of Service (`TERMS_OF_SERVICE.md`)
Complete terms of service covering:
- Account registration requirements
- User conduct rules
- Prohibited activities (cheating, harassment)
- Zone ownership rules
- Safety responsibilities
- Intellectual property
- Liability limitations
- Dispute resolution
- Termination conditions

### 3. Legal Screen (`src/screens/LegalScreen.tsx`)
In-app screen to display:
- Privacy Policy (formatted for mobile)
- Terms of Service (formatted for mobile)
- Easy-to-read summaries
- Highlighted important sections

---

## 🔧 How to Use in Your App

### Option 1: Link to Legal Screen (Implemented)

Already added to navigation! Users can view from:

**From Auth Screens:**
```typescript
// Add to SignUpScreen.tsx or LoginScreen.tsx
<TouchableOpacity 
  onPress={() => navigation.navigate('Legal', { type: 'privacy' })}
>
  <Text>Privacy Policy</Text>
</TouchableOpacity>

<TouchableOpacity 
  onPress={() => navigation.navigate('Legal', { type: 'terms' })}
>
  <Text>Terms of Service</Text>
</TouchableOpacity>
```

**From Profile/Settings:**
```typescript
<TouchableOpacity 
  onPress={() => navigation.navigate('Legal', { type: 'privacy' })}
>
  <Text>Privacy Policy</Text>
</TouchableOpacity>
```

### Option 2: Host on Website

1. Create a simple website (e.g., terrax.app)
2. Add pages:
   - `/privacy` - Privacy Policy
   - `/terms` - Terms of Service
3. Link from app:

```typescript
import { Linking } from 'react-native';

<TouchableOpacity 
  onPress={() => Linking.openURL('https://terrax.app/privacy')}
>
  <Text>Privacy Policy</Text>
</TouchableOpacity>
```

### Option 3: Both (Recommended)

- Host on website for official version
- Show in-app for convenience
- Link to website version from app

---

## 📱 Where to Add Links

### 1. Sign Up Screen

Add checkbox and links:

```typescript
import { useState } from 'react';

const [agreedToTerms, setAgreedToTerms] = useState(false);

// Add before Sign Up button
<View style={styles.termsContainer}>
  <CheckBox
    value={agreedToTerms}
    onValueChange={setAgreedToTerms}
  />
  <Text style={styles.termsText}>
    I agree to the{' '}
    <Text 
      style={styles.link}
      onPress={() => navigation.navigate('Legal', { type: 'terms' })}
    >
      Terms of Service
    </Text>
    {' '}and{' '}
    <Text 
      style={styles.link}
      onPress={() => navigation.navigate('Legal', { type: 'privacy' })}
    >
      Privacy Policy
    </Text>
  </Text>
</View>

// Disable button if not agreed
<TouchableOpacity
  style={[styles.button, !agreedToTerms && styles.buttonDisabled]}
  onPress={handleSignUp}
  disabled={!agreedToTerms}
>
  <Text>Sign Up</Text>
</TouchableOpacity>
```

### 2. Login Screen

Add links at bottom:

```typescript
<View style={styles.footer}>
  <TouchableOpacity 
    onPress={() => navigation.navigate('Legal', { type: 'privacy' })}
  >
    <Text style={styles.footerLink}>Privacy Policy</Text>
  </TouchableOpacity>
  <Text style={styles.separator}>•</Text>
  <TouchableOpacity 
    onPress={() => navigation.navigate('Legal', { type: 'terms' })}
  >
    <Text style={styles.footerLink}>Terms of Service</Text>
  </TouchableOpacity>
</View>
```

### 3. Profile/Settings Screen

Add section:

```typescript
<View style={styles.section}>
  <Text style={styles.sectionTitle}>Legal</Text>
  
  <TouchableOpacity 
    style={styles.menuItem}
    onPress={() => navigation.navigate('Legal', { type: 'privacy' })}
  >
    <Text style={styles.menuText}>Privacy Policy</Text>
    <Text style={styles.arrow}>→</Text>
  </TouchableOpacity>
  
  <TouchableOpacity 
    style={styles.menuItem}
    onPress={() => navigation.navigate('Legal', { type: 'terms' })}
  >
    <Text style={styles.menuText}>Terms of Service</Text>
    <Text style={styles.arrow}>→</Text>
  </TouchableOpacity>
</View>
```

---

## 🌐 Hosting on Website (Optional)

### Quick Setup with GitHub Pages (Free)

1. **Create repository:**
```bash
mkdir terrax-legal
cd terrax-legal
git init
```

2. **Create HTML files:**

**index.html:**
```html
<!DOCTYPE html>
<html>
<head>
  <title>TerraX Legal</title>
  <style>
    body { font-family: Arial; max-width: 800px; margin: 0 auto; padding: 20px; }
    h1 { color: #cdff49; }
  </style>
</head>
<body>
  <h1>TerraX Legal Documents</h1>
  <ul>
    <li><a href="/privacy">Privacy Policy</a></li>
    <li><a href="/terms">Terms of Service</a></li>
  </ul>
</body>
</html>
```

**privacy.html:** (Copy from PRIVACY_POLICY.md, convert to HTML)

**terms.html:** (Copy from TERMS_OF_SERVICE.md, convert to HTML)

3. **Deploy to GitHub Pages:**
```bash
git add .
git commit -m "Add legal documents"
git push origin main

# Enable GitHub Pages in repository settings
```

4. **Access at:** `https://yourusername.github.io/terrax-legal/`

---

## ✏️ Customization Needed

Before using these documents, you MUST customize:

### 1. Contact Information
Replace placeholders with your actual info:
- `privacy@terrax.app` → Your email
- `support@terrax.app` → Your support email
- `legal@terrax.app` → Your legal email
- `[Your Company Address]` → Your address
- `[Your City]` → Your city

### 2. Company Information
Add your:
- Company name
- Registration number
- Business address
- Data Protection Officer (if required)

### 3. Jurisdiction
Update governing law section:
- Country
- State/Province
- City

### 4. Data Location
Update where data is stored:
- Firebase region (currently: asia-south1)
- Backup locations

### 5. Third-Party Services
Add any additional services you use:
- Analytics tools
- Crash reporting
- Payment processors (if applicable)

---

## 📋 App Store Requirements

### Apple App Store

**Required:**
- Privacy Policy URL
- Terms of Service URL (optional but recommended)
- Privacy practices disclosure in App Store Connect

**Where to add:**
1. App Store Connect → Your App → App Privacy
2. Fill out data collection questionnaire
3. Add Privacy Policy URL

### Google Play Store

**Required:**
- Privacy Policy URL (mandatory)
- Terms of Service URL (optional)

**Where to add:**
1. Play Console → Your App → Store Presence → Privacy Policy
2. Add URL to hosted privacy policy

---

## 🔒 Legal Compliance Checklist

### GDPR (EU Users)
- ✅ Explain what data is collected
- ✅ Explain why data is collected
- ✅ Explain user rights (access, delete, export)
- ✅ Provide contact for data requests
- ✅ Explain data retention
- ✅ Explain data transfers

### CCPA (California Users)
- ✅ Disclose data collection
- ✅ Explain data sharing
- ✅ State "we do not sell personal information"
- ✅ Provide opt-out mechanism
- ✅ Explain user rights

### COPPA (Children)
- ✅ State app is not for children under 13
- ✅ Do not knowingly collect children's data
- ✅ Provide parent contact method

---

## 🚨 Important Notes

### 1. Not Legal Advice
These documents are templates. For legal certainty:
- Consult a lawyer
- Customize for your jurisdiction
- Review regularly

### 2. Keep Updated
Update documents when you:
- Add new features
- Change data practices
- Add third-party services
- Expand to new regions

### 3. Notify Users
When updating:
- Update "Last Updated" date
- Notify users via email
- Require acceptance for major changes
- Keep old versions archived

### 4. Enforce Terms
- Monitor for violations
- Ban cheaters
- Respond to abuse reports
- Document enforcement actions

---

## 📞 Support Emails to Set Up

Create these email addresses:

1. **privacy@terrax.app** - Privacy inquiries
2. **support@terrax.app** - General support
3. **legal@terrax.app** - Legal matters
4. **dpo@terrax.app** - Data Protection Officer (GDPR)

Or use a single email with filters:
- `contact@terrax.app`

---

## ✅ Implementation Checklist

- [ ] Customize contact information
- [ ] Customize company information
- [ ] Update jurisdiction
- [ ] Add to Sign Up screen (with checkbox)
- [ ] Add to Login screen (footer links)
- [ ] Add to Profile/Settings screen
- [ ] Host on website (optional)
- [ ] Add URLs to App Store Connect
- [ ] Add URLs to Play Console
- [ ] Set up support emails
- [ ] Test all links work
- [ ] Review with lawyer (recommended)

---

## 🎉 You're Done!

Your app now has:
- ✅ Comprehensive Privacy Policy
- ✅ Complete Terms of Service
- ✅ In-app legal screen
- ✅ Ready for app store submission

**Next steps:**
1. Customize the documents
2. Add links to auth screens
3. Host on website (optional)
4. Submit to app stores

---

**Questions?** Contact legal@terrax.app (after you set it up! 😄)

Last Updated: December 3, 2024
