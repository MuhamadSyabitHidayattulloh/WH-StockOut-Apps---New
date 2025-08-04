import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
  StatusBar,
  Dimensions,
} from 'react-native';
import { BlurView } from '@react-native-community/blur';
import Icon from 'react-native-vector-icons/MaterialIcons';
import axios from 'axios';
import { checkUserIDAPI, registerAccountAPI } from '../api';

const { width, height } = Dimensions.get('window');

interface RegisterProps {
  navigation: any;
}

const Register: React.FC<RegisterProps> = ({ navigation }) => {
  const [userID, setUserID] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [plant, setPlant] = useState('');
  const [buCode, setBuCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [isDropDownVisible, setIsDropDownVisible] = useState(false);
  const [isDropDownVisiblePlant, setIsDropDownVisiblePlant] = useState(false);

  // Predefined list of companies
  const companies = ['DNIA', 'HDI', 'DMIA', 'DSIA', 'TACI'];
  const plants = ['SUNTER', 'BEKASI', 'FAJAR'];

  const checkUserID = async () => {
    setIsLoading(true);
    try {
      const result = await axios.post(checkUserIDAPI, { userID });
      if (result.data === 'notExisted') {
        setStep(2);
      } else {
        Alert.alert('Data sudah terdaftar!');
      }
    } catch (error) {
      console.log('Error', error);
      Alert.alert('Error', 'Failed to check database');
    } finally {
      setIsLoading(false);
    }
  };

  const registerNewAcc = async () => {
    setIsLoading(true);

    if (!userID || !password || !name || !buCode || !company || !plant) {
      Alert.alert('Error', 'You must fill all the form fields!');
      setIsLoading(false);
      return;
    }

    try {
      const result = await axios.post(registerAccountAPI, {
        userID,
        password,
        name,
        email,
        company,
        plant,
        buCode,
      });
      if (result.data === 'addedNewUser') {
        Alert.alert('Success', 'Account registered successfully!');
        resetForm();
      } else {
        Alert.alert(
          'Registration failed',
          result.message || 'Please try again.',
        );
      }
      console.log(result.data);
    } catch (error) {
      console.error('Registration error:', error);
      Alert.alert('Error', 'Failed to register account');
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setUserID('');
    setPassword('');
    setName('');
    setEmail('');
    setCompany('');
    setPlant('');
    setBuCode('');
    setStep(1);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      
      {/* Background Gradient */}
      <View style={styles.backgroundGradient} />
      
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {isLoading && (
          <View style={styles.loadingOverlay}>
            <ActivityIndicator size="large" color="#ffffff" />
          </View>
        )}
        
        <View style={styles.glassContainer}>
          <BlurView
            style={styles.glassCard}
            blurType="light"
            blurAmount={10}
            reducedTransparencyFallbackColor="rgba(255, 255, 255, 0.1)"
          >
            <Text style={styles.title}>WH Stockout Apps</Text>
            <Text style={styles.header}>REGISTRASI</Text>

            {/* Step 1 Components: userID input is always visible */}
            <View style={styles.inputContainer}>
              <Icon name="person" size={20} color="rgba(255, 255, 255, 0.7)" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="NPK"
                value={userID}
                onChangeText={setUserID}
                placeholderTextColor="rgba(255, 255, 255, 0.7)"
              />
            </View>
            
            {step === 1 && (
              <TouchableOpacity
                style={styles.button}
                onPress={checkUserID}
                disabled={isLoading}
              >
                <Text style={styles.buttonText}>NEXT</Text>
              </TouchableOpacity>
            )}

            {/* Step 2 Components */}
            {step === 2 && (
              <>
                <View style={styles.inputContainer}>
                  <Icon name="lock" size={20} color="rgba(255, 255, 255, 0.7)" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="PASSWORD"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    placeholderTextColor="rgba(255, 255, 255, 0.7)"
                  />
                </View>
                
                <View style={styles.inputContainer}>
                  <Icon name="badge" size={20} color="rgba(255, 255, 255, 0.7)" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="NAMA"
                    value={name}
                    onChangeText={setName}
                    placeholderTextColor="rgba(255, 255, 255, 0.7)"
                  />
                </View>
                
                <View style={styles.inputContainer}>
                  <Icon name="email" size={20} color="rgba(255, 255, 255, 0.7)" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="EMAIL (optional)"
                    value={email}
                    onChangeText={setEmail}
                    placeholderTextColor="rgba(255, 255, 255, 0.7)"
                  />
                </View>
                
                <View style={styles.inputContainer}>
                  <Icon name="code" size={20} color="rgba(255, 255, 255, 0.7)" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="BU CODE"
                    value={buCode}
                    onChangeText={setBuCode}
                    placeholderTextColor="rgba(255, 255, 255, 0.7)"
                  />
                </View>
                
                <Text style={styles.label}>Company</Text>
                <TouchableWithoutFeedback
                  onPress={() => setIsDropDownVisible(!isDropDownVisible)}>
                  <View style={styles.selectContainer}>
                    <Icon name="business" size={20} color="rgba(255, 255, 255, 0.7)" style={styles.inputIcon} />
                    <Text style={styles.selectText}>
                      {company || 'Select a company'}
                    </Text>
                    <Icon name="arrow-drop-down" size={20} color="rgba(255, 255, 255, 0.7)" style={styles.dropdownIcon} />
                  </View>
                </TouchableWithoutFeedback>

                {isDropDownVisible && (
                  <BlurView style={styles.dropdown} blurType="light" blurAmount={10}>
                    {companies.map((companyItem, index) => (
                      <TouchableOpacity
                        key={index}
                        style={styles.dropdownItem}
                        onPress={() => {
                          setCompany(companyItem);
                          setIsDropDownVisible(false);
                        }}>
                        <Text style={styles.dropdownItemText}>{companyItem}</Text>
                      </TouchableOpacity>
                    ))}
                  </BlurView>
                )}

                <Text style={styles.label}>Plant</Text>
                <TouchableWithoutFeedback
                  onPress={() =>
                    setIsDropDownVisiblePlant(!isDropDownVisiblePlant)
                  }>
                  <View style={styles.selectContainer}>
                    <Icon name="location-city" size={20} color="rgba(255, 255, 255, 0.7)" style={styles.inputIcon} />
                    <Text style={styles.selectText}>
                      {plant || 'Select a plant'}
                    </Text>
                    <Icon name="arrow-drop-down" size={20} color="rgba(255, 255, 255, 0.7)" style={styles.dropdownIcon} />
                  </View>
                </TouchableWithoutFeedback>

                {isDropDownVisiblePlant && (
                  <BlurView style={styles.dropdown} blurType="light" blurAmount={10}>
                    {plants.map((plantItem, index) => (
                      <TouchableOpacity
                        key={index}
                        style={styles.dropdownItem}
                        onPress={() => {
                          setPlant(plantItem);
                          setIsDropDownVisiblePlant(false);
                        }}>
                        <Text style={styles.dropdownItemText}>{plantItem}</Text>
                      </TouchableOpacity>
                    ))}
                  </BlurView>
                )}

                <TouchableOpacity
                  style={styles.button}
                  onPress={registerNewAcc}
                  disabled={isLoading}>
                  <Text style={styles.buttonText}>DAFTAR</Text>
                </TouchableOpacity>
              </>
            )}

            <Text style={styles.registerText}>
              Sudah terdaftar?{' '}
              <Text
                style={styles.link}
                onPress={() => {
                  navigation.navigate('Login');
                }}>
                Login
              </Text>
            </Text>
          </BlurView>
        </View>
        
        <Text style={styles.footer}>&copy; PED - Denso Indonesia 2025</Text>
      </ScrollView>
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
  },
  scrollContainer: {
    flexGrow: 1,
    padding: 20,
    paddingTop: 60,
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 1000,
  },
  glassContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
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
  title: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: 'rgba(255, 255, 255, 0.9)',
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
  button: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 15,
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
    fontSize: 16,
    fontWeight: 'bold',
  },
  label: {
    marginVertical: 5,
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 14,
    fontWeight: '500',
  },
  selectContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    height: 50,
  },
  selectText: {
    flex: 1,
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 16,
  },
  dropdownIcon: {
    marginRight: 15,
  },
  dropdown: {
    position: 'absolute',
    top: 250,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    maxHeight: 180,
    zIndex: 9999,
  },
  dropdownItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  dropdownItemText: {
    color: '#ffffff',
    fontSize: 16,
  },
  registerText: {
    marginTop: 10,
    textAlign: 'center',
    color: 'rgba(255, 255, 255, 0.7)',
  },
  link: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  footer: {
    color: 'rgba(255, 255, 255, 0.5)',
    textAlign: 'center',
    marginTop: 20,
    fontSize: 12,
  },
});

export default Register;

