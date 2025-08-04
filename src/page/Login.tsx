import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Dimensions,
  StatusBar,
  ImageBackground,
  Platform,
} from 'react-native';
import { BlurView } from '@react-native-community/blur';
import Icon from 'react-native-vector-icons/MaterialIcons';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LottieView from 'lottie-react-native';
import Sound from 'react-native-sound';
import { loginApi } from '../api';

const { width, height } = Dimensions.get('window');

interface LoginProps {
  navigation: any;
  onLogin: (name?: string) => void;
}

const Login: React.FC<LoginProps> = ({ navigation, onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginAnimation, setLoginAnimation] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const refUsername = useRef<TextInput>(null);
  const refPassword = useRef<TextInput>(null);

  useEffect(() => {
    checklogin();
  }, []);

  const checklogin = async () => {
    const isLoggedIn = await AsyncStorage.getItem('isLoggedIn');
    if (isLoggedIn === 'true') {
      const userData = await AsyncStorage.getItem('userDataLogin');
      if (userData) {
        const user = JSON.parse(userData);
        onLogin(user.name || 'User');
      } else {
        onLogin();
      }
    }
  };

  const setAsyncData = async (key: string, value: any) => {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.log(error);
    }
  };

  const handleLogin = () => {
    const data = {
      USERNAME: username,
      PASSWORD: password,
    };
    if (username && password) {
      axios
        .post(loginApi, data)
        .then(async response => {
          const user = response.data.data;
          await setAsyncData('isLoggedIn', 'true');
          await setAsyncData('userDataLogin', user);
          await showLoginAnimation();
          onLogin(user.name || 'User');
        })
        .catch(error => {
          alert('Username or password incorrect');
          refUsername.current?.clear();
          refPassword.current?.clear();
          refUsername.current?.focus();
        });
    }
  };

  const playLoginSound = () => {
    const loginSound = new Sound(
      require('../assets/sounds/login.mp3'),
      error => {
        if (error) {
          console.log('Failed to load the sound', error);
          return;
        }
        loginSound.play();
      },
    );
  };

  const showLoginAnimation = () => {
    return new Promise<void>((resolve, reject) => {
      try {
        setLoginAnimation(true);
        playLoginSound();
        setTimeout(() => {
          setLoginAnimation(false);
          resolve();
        }, 750);
      } catch (error) {
        console.error(error);
        reject(error);
      }
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      
      {/* Background Gradient */}
      <View style={styles.backgroundGradient} />
      
      {/* Glassmorphism Card */}
      <View style={styles.glassContainer}>
        <BlurView
          style={styles.glassCard}
          blurType="light"
          blurAmount={10}
          reducedTransparencyFallbackColor="rgba(255, 255, 255, 0.1)"
        >
          <View style={styles.welcomeSection}>
            <Text style={styles.title}>Welcome to</Text>
            <Text style={styles.appTitle}>WH Stockout Apps</Text>
          </View>

          <View style={styles.formSection}>
            <Text style={styles.subtitle}>Please login to your account</Text>
            
            <View style={styles.inputContainer}>
              <Icon name="person" size={20} color="rgba(255, 255, 255, 0.7)" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="NPK"
                value={username}
                ref={refUsername}
                onChangeText={setUsername}
                placeholderTextColor="rgba(255, 255, 255, 0.7)"
              />
            </View>
            
            <View style={styles.inputContainer}>
              <Icon name="lock" size={20} color="rgba(255, 255, 255, 0.7)" style={styles.inputIcon} />
              <TextInput
                style={[styles.input, styles.passwordInput]}
                placeholder="PASSWORD"
                secureTextEntry={!showPassword}
                value={password}
                ref={refPassword}
                onChangeText={setPassword}
                placeholderTextColor="rgba(255, 255, 255, 0.7)"
              />
              <TouchableOpacity
                style={styles.eyeIcon}
                onPress={() => setShowPassword(!showPassword)}>
                <Icon
                  name={showPassword ? 'visibility' : 'visibility-off'}
                  size={20}
                  color="rgba(255, 255, 255, 0.7)"
                />
              </TouchableOpacity>
            </View>
            
            <TouchableOpacity style={styles.button} onPress={handleLogin}>
              <Text style={styles.buttonText}>Login</Text>
            </TouchableOpacity>
            
            <Text style={styles.footerText}>
              Belum punya akun?{' '}
              <Text
                style={styles.linkText}
                onPress={() => navigation.navigate('Register')}>
                Daftar
              </Text>
            </Text>
          </View>
        </BlurView>
      </View>

      <Text style={styles.footer}>&copy; PED - Denso Indonesia 2025</Text>

      <Modal
        animationType="fade"
        transparent={true}
        visible={loginAnimation}
        onRequestClose={() => {
          setLoginAnimation(false);
        }}>
        <View style={styles.modalContainer}>
          <LottieView
            source={require('../assets/animations/login.json')}
            autoPlay
            loop
            style={styles.lottieAnimation}
          />
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  backgroundGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  },
  glassContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  glassCard: {
    width: '100%',
    maxWidth: 400,
    borderRadius: 20,
    padding: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.44,
    shadowRadius: 10.32,
    elevation: 16,
  },
  welcomeSection: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 18,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    marginBottom: 5,
  },
  appTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
  },
  formSection: {
    width: '100%',
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: 25,
    textAlign: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  inputIcon: {
    marginLeft: 15,
    marginRight: 10,
  },
  input: {
    flex: 1,
    height: 50,
    color: '#ffffff',
    fontSize: 16,
    paddingRight: 15,
  },
  passwordInput: {
    paddingRight: 50,
  },
  eyeIcon: {
    position: 'absolute',
    right: 15,
    padding: 5,
  },
  button: {
    width: '100%',
    height: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  footerText: {
    marginTop: 20,
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 14,
    textAlign: 'center',
  },
  linkText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  footer: {
    color: 'rgba(255, 255, 255, 0.5)',
    textAlign: 'center',
    marginBottom: 20,
    fontSize: 12,
    position: 'absolute',
    bottom: 20,
    left: 0,
    right: 0,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  lottieAnimation: {
    width: 300,
    height: 300,
  },
});

export default Login;

