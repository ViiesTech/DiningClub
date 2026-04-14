import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import Routes from './src/routes/Routes';
import { Platform } from 'react-native';
import SystemNavigationBar from 'react-native-system-navigation-bar';

const App = () => {
    useEffect(() => {
    if (Platform.OS === 'android') {
      SystemNavigationBar.stickyImmersive();
    }
  }, []);
  return (
    <NavigationContainer>
      <Routes />
    </NavigationContainer>
  );
};

export default App;