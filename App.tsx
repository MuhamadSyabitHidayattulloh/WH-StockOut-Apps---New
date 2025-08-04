import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as eva from '@eva-design/eva';
import { ApplicationProvider, IconRegistry } from '@ui-kitten/components';
import { EvaIconsPack } from '@ui-kitten/eva-icons';
import { StatusBar } from 'react-native';

// Import theme provider
import { ThemeProvider, useTheme } from './src/context/ThemeContext';

// Import your pages
import Login from './src/page/Login';
import Home from './src/page/Home';
import Stockout from './src/subpage/Stockout';
import WInstruction from './src/subpage/WInstruction';
import WOInstruction from './src/subpage/WOInstruction';
import ShoppingList from './src/subpage/ShoppingList';
import Register from './src/page/Register';
import FullCameraScan from './src/page/FullCameraScan';

const Stack = createNativeStackNavigator();

const AppContent: React.FC = () => {
  const { theme } = useTheme();
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);
  const [userName, setUserName] = React.useState('');

  const handleLogin = (name?: string) => {
    setUserName(name || 'User');
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserName('');
  };

  return (
    <>
      <StatusBar
        barStyle={theme.isDark ? 'light-content' : 'dark-content'}
        backgroundColor="transparent"
        translucent
      />
      <ApplicationProvider
        {...eva}
        theme={theme.isDark ? eva.dark : eva.light}
      >
        <NavigationContainer>
          {isLoggedIn ? (
            <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
              <Stack.Screen name="Home">
                {props => <Home {...props} onLogout={handleLogout} />}
              </Stack.Screen>
              <Stack.Screen name="Stockout" component={Stockout} />
              <Stack.Screen name="WInstruction">
                {props => <WInstruction {...props} onLogout={handleLogout} />}
              </Stack.Screen>
              <Stack.Screen name="WOInstruction" component={WOInstruction} />
              <Stack.Screen name="ShoppingList" component={ShoppingList} />
              <Stack.Screen name="FullCameraScan" component={FullCameraScan} />
            </Stack.Navigator>
          ) : (
            <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
              <Stack.Screen name="Login">
                {props => <Login {...props} onLogin={handleLogin} />}
              </Stack.Screen>
              <Stack.Screen name="Register" component={Register} />
            </Stack.Navigator>
          )}
        </NavigationContainer>
      </ApplicationProvider>
    </>
  );
};

function App() {
  return (
    <>
      <IconRegistry icons={EvaIconsPack} />
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </>
  );
}

export default App;


