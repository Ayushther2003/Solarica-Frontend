import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ImageBackground,
  StyleSheet,
} from 'react-native';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import { Colors } from '../../theme/colors';

import {
  screenWidth,
  screenHeight,
  scale,
  verticalScale,
  moderateScale,
  fontR,
} from '../../utils/responsive';
import { USERS } from '../../utils/Constants';
import { replace } from '../../utils/NavigationUtils';

const HEADER_HEIGHT = screenHeight * 0.35;

const LoginScreen = () => {
  const [identifier, setIdentifier] = useState(''); // email or phone
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // --------------------------------------------------------------------
  // 📌 VALIDATION HELPERS
  // --------------------------------------------------------------------
  const isValidEmail = (value: string) => /\S+@\S+\.\S+/.test(value.trim());

  const isValidMobile = (value: string) => /^[0-9]{10}$/.test(value.trim());

  // --------------------------------------------------------------------
  // 📌 MAIN LOGIN FUNCTION
  // --------------------------------------------------------------------
  const validateLogin = () => {
    setError('');

    if (!identifier.trim() || !password.trim()) {
      setError('Please fill all fields');
      return;
    }

    if (!isValidEmail(identifier) && !isValidMobile(identifier)) {
      setError('Enter a valid email or 10-digit mobile number');
      return;
    }

    const user = USERS.find(
      u =>
        (u.email === identifier.trim() || u.mobile === identifier.trim()) &&
        u.password === password.trim(),
    );

    if (!user) {
      setError('Invalid email/mobile or password');
      return;
    }

    // ----------------------------------------------------------------
    // ✔ ROLE BASED NAVIGATION (Using your navigationRef helpers)
    // ----------------------------------------------------------------
    switch (user.role) {
      case 'admin':
        replace('AdminDrawer');
        break;
      case 'driver':
        replace('DriverDrawer');
        break;
      case 'security':
        replace('SecurityDrawer');
        break;
      default:
        setError('No dashboard found for this role');
    }
  };

  // --------------------------------------------------------------------

  return (
    <View style={styles.container}>
      {/* HEADER IMAGE */}
      <ImageBackground
        source={require('../../assets/images/login_bg.jpg')}
        style={styles.imageBackground}
        resizeMode="cover"
      >
        <View style={styles.curvePlaceholder} />
      </ImageBackground>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <Text style={styles.loginTitle}>Welcome </Text>
          <Text style={styles.loginSubtitle}>Login to continue</Text>

          {/* IDENTIFIER FIELD */}
          <View style={styles.inputContainer}>
            <Icon
              name="email"
              size={moderateScale(22)}
              color={Colors.brand.primary}
            />
            <TextInput
              placeholder="Email or Mobile"
              placeholderTextColor={Colors.text.muted}
              style={styles.input}
              value={identifier}
              onChangeText={setIdentifier}
              keyboardType="default"
            />
          </View>

          {/* PASSWORD FIELD */}
          {/* PASSWORD FIELD */}
          <View style={styles.inputContainer}>
            <Icon
              name="lock-outline"
              size={moderateScale(22)}
              color={Colors.brand.primary}
            />

            <TextInput
              placeholder="Password"
              placeholderTextColor={Colors.text.muted}
              secureTextEntry={!showPassword}
              style={styles.input}
              value={password}
              onChangeText={setPassword}
            />

            {/* EYE ICON */}
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              style={styles.eyeButton}
            >
              <Icon
                name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                size={moderateScale(22)}
                color={Colors.text.secondary}
              />
            </TouchableOpacity>
          </View>

          {/* ERROR MESSAGE */}
          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          {/* LOGIN BUTTON */}
          <TouchableOpacity style={styles.loginButton} onPress={validateLogin}>
            <Text style={styles.loginButtonText}>Login</Text>
          </TouchableOpacity>

          {/* FORGOT PASSWORD */}
          <Text style={styles.forgotPassword}>Forgot Password?</Text>

          {/* OR */}
          <Text style={styles.orText}>or Visit </Text>

          {/* SOCIAL LOGIN BUTTONS */}
          <View style={styles.socialContainer}>
            <TouchableOpacity style={styles.socialButton}>
              <Icon
                name="google"
                size={moderateScale(28)}
                color={Colors.brand.primary}
              />
            </TouchableOpacity>

            <TouchableOpacity style={styles.socialButton}>
              <Icon
                name="facebook"
                size={moderateScale(28)}
                color={Colors.brand.primary}
              />
            </TouchableOpacity>

            <TouchableOpacity style={styles.socialButton}>
              <Icon
                name="instagram"
                size={moderateScale(28)}
                color={Colors.brand.primary}
              />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default LoginScreen;
const styles = StyleSheet.create({
  eyeButton: {
    padding: scale(4),
  },

  container: {
    flex: 1,
    backgroundColor: Colors.backgrounds.soft,
  },

  imageBackground: {
    width: screenWidth,
    height: HEADER_HEIGHT,
    position: 'absolute',
    top: 0,
  },

  curvePlaceholder: {
    position: 'absolute',
    bottom: -verticalScale(5),
    height: verticalScale(5),
    backgroundColor: Colors.backgrounds.soft,
    left: 0,
    right: 0,
  },

  scrollContent: {
    paddingTop: HEADER_HEIGHT * 0.75,
    paddingHorizontal: scale(20),
  },

  card: {
    backgroundColor: Colors.ui.card,
    borderRadius: moderateScale(25),
    paddingHorizontal: scale(26),
    paddingVertical: verticalScale(26),
    elevation: 10,
  },

  loginTitle: {
    fontSize: fontR(26),
    fontWeight: '700',
    color: Colors.brand.primary,
    textAlign: 'center',
  },

  loginSubtitle: {
    fontSize: fontR(14),
    textAlign: 'center',
    color: Colors.text.secondary,
    marginBottom: verticalScale(20),
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: scale(1.3),
    borderBottomColor: Colors.ui.label,
    marginBottom: verticalScale(25),
    paddingBottom: verticalScale(6),
  },

  input: {
    flex: 1,
    marginLeft: scale(10),
    color: Colors.text.primary,
    fontSize: fontR(16),
  },

  errorText: {
    color: 'red',
    textAlign: 'center',
    fontSize: fontR(14),
    marginBottom: verticalScale(10),
  },

  loginButton: {
    backgroundColor: Colors.brand.primary,
    paddingVertical: verticalScale(14),
    borderRadius: moderateScale(30),
    alignItems: 'center',
  },

  loginButtonText: {
    color: '#fff',
    fontSize: fontR(18),
    fontWeight: '600',
  },

  forgotPassword: {
    textAlign: 'center',
    color: Colors.text.secondary,
    marginTop: verticalScale(12),
  },

  orText: {
    textAlign: 'center',
    marginVertical: verticalScale(12),
    color: Colors.text.muted,
    fontSize: fontR(14),
  },

  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: verticalScale(10),
    gap: scale(25),
  },

  socialButton: {
    padding: scale(8),
  },
});
