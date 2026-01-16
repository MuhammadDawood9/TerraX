# Figma Integration Guide

## How to Apply Figma Designs to TerraX

Once you have your Figma design ready, follow these steps to integrate it into the app.

## Step 1: Export Design Tokens

### Colors
1. In Figma, note all colors used
2. Create a colors file:

```typescript
// src/theme/colors.ts
export const colors = {
  primary: '#007AFF',      // Replace with Figma primary
  secondary: '#5856D6',    // Replace with Figma secondary
  background: '#FFFFFF',
  text: '#000000',
  textSecondary: '#666666',
  border: '#E5E5E5',
  success: '#34C759',
  error: '#FF3B30',
  warning: '#FF9500',
  
  // Zone colors
  zoneUnclaimed: '#CCCCCC',
  zoneClaimed: '#007AFF',
  zoneEnemy: '#FF3B30',
};
```

### Typography
```typescript
// src/theme/typography.ts
export const typography = {
  h1: {
    fontSize: 32,
    fontWeight: 'bold',
    lineHeight: 40,
  },
  h2: {
    fontSize: 24,
    fontWeight: 'bold',
    lineHeight: 32,
  },
  body: {
    fontSize: 16,
    fontWeight: 'normal',
    lineHeight: 24,
  },
  caption: {
    fontSize: 12,
    fontWeight: 'normal',
    lineHeight: 16,
  },
};
```

### Spacing
```typescript
// src/theme/spacing.ts
export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};
```

## Step 2: Export Assets

### Icons
1. Export all icons as SVG from Figma
2. Place in `assets/icons/`
3. Use react-native-svg to render

### Images
1. Export images at @1x, @2x, @3x
2. Place in `assets/images/`
3. Use Image component

### Logo
1. Export logo as PNG and SVG
2. Place in `assets/`
3. Update app.json icon paths

## Step 3: Update Screens

### Example: Updating MapScreen

```typescript
// Before (generic)
<TouchableOpacity style={styles.button}>
  <Text>Start Run</Text>
</TouchableOpacity>

// After (Figma-styled)
<TouchableOpacity 
  style={[
    styles.button,
    { 
      backgroundColor: colors.primary,
      borderRadius: 12,
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.lg,
    }
  ]}
>
  <Text style={[typography.h2, { color: colors.background }]}>
    Start Run
  </Text>
</TouchableOpacity>
```

## Step 4: Component Library

Create reusable components matching Figma:

```typescript
// src/components/Button.tsx
import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors, typography, spacing } from '../theme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
}

export const Button: React.FC<ButtonProps> = ({ 
  title, 
  onPress, 
  variant = 'primary' 
}) => {
  return (
    <TouchableOpacity 
      style={[styles.button, styles[variant]]}
      onPress={onPress}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: 12,
    alignItems: 'center',
  },
  primary: {
    backgroundColor: colors.primary,
  },
  secondary: {
    backgroundColor: colors.secondary,
  },
  danger: {
    backgroundColor: colors.error,
  },
  text: {
    ...typography.body,
    color: colors.background,
    fontWeight: '600',
  },
});
```

## Step 5: Screen-by-Screen Updates

### AuthScreen
- [ ] Update logo placement
- [ ] Style input fields
- [ ] Style buttons
- [ ] Add background gradient/image
- [ ] Match spacing

### MapScreen
- [ ] Style run button
- [ ] Add stats overlay (distance, time, pace)
- [ ] Style zone markers
- [ ] Add mini-map controls
- [ ] Match map theme

### ProfileScreen
- [ ] Style avatar
- [ ] Create stat cards
- [ ] Style badge display
- [ ] Add premium badge
- [ ] Match layout

### LeaderboardScreen
- [ ] Style list items
- [ ] Add rank badges
- [ ] Style user cards
- [ ] Add filters
- [ ] Match colors

## Step 6: Animations

Add animations matching Figma prototypes:

```typescript
import { Animated } from 'react-native';

// Example: Fade in animation
const fadeAnim = useRef(new Animated.Value(0)).current;

useEffect(() => {
  Animated.timing(fadeAnim, {
    toValue: 1,
    duration: 300,
    useNativeDriver: true,
  }).start();
}, []);

<Animated.View style={{ opacity: fadeAnim }}>
  {/* Content */}
</Animated.View>
```

## Step 7: Responsive Design

Ensure designs work on different screen sizes:

```typescript
import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    width: width * 0.9,
    maxWidth: 400,
  },
});
```

## Tools to Help

### Figma Plugins
- **Figma to React Native**: Export styles directly
- **Design Tokens**: Export design system
- **Icon Export**: Batch export icons

### VS Code Extensions
- **Figma for VS Code**: View designs in editor
- **Color Highlight**: Preview colors in code

## Checklist

- [ ] Export all colors from Figma
- [ ] Export all typography styles
- [ ] Export all spacing values
- [ ] Export all icons as SVG
- [ ] Export all images at multiple resolutions
- [ ] Create theme files (colors, typography, spacing)
- [ ] Create reusable components (Button, Card, Input, etc.)
- [ ] Update all screens to match Figma
- [ ] Add animations from Figma prototypes
- [ ] Test on multiple screen sizes
- [ ] Verify colors match exactly (use color picker)
- [ ] Verify spacing matches exactly
- [ ] Get design approval

## Tips

1. **Use exact values**: Don't approximate colors or spacing
2. **Component-first**: Build reusable components before screens
3. **Test early**: Check designs on real devices frequently
4. **Iterate**: Don't try to match everything at once
5. **Communicate**: Ask designer for clarification when needed

## Common Figma → React Native Mappings

| Figma | React Native |
|-------|--------------|
| Frame | View |
| Text | Text |
| Rectangle | View with backgroundColor |
| Auto Layout | flexbox (flexDirection, justifyContent, alignItems) |
| Padding | padding, paddingVertical, paddingHorizontal |
| Gap | marginBottom, marginRight |
| Border Radius | borderRadius |
| Shadow | shadowColor, shadowOffset, shadowOpacity, shadowRadius (iOS) / elevation (Android) |

## Next Steps

1. Share Figma link with development team
2. Schedule design review meeting
3. Create component library first
4. Update screens one by one
5. Test on iOS and Android
6. Get final design approval
