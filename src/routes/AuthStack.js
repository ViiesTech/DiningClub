import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import GetStarted from '../screens/AuthScreens/GetStarted';
import Login from '../screens/AuthScreens/Login';
import Signup from '../screens/AuthScreens/Signup';
import OtpVerfiy from '../screens/AuthScreens/OtpVerfiy';
import BenfitSummary from '../screens/AuthScreens/BenfitSummary';
import RegistrationStep3 from '../screens/AuthScreens/RegistrationStep3';
import RegistrationStep4 from '../screens/AuthScreens/RegistrationStep4';

const Stack = createNativeStackNavigator();

const AuthStack = () => (
  <Stack.Navigator
    initialRouteName="GetStarted"
    screenOptions={{ headerShown: false }}
  >
    <Stack.Screen
      name="GetStarted"
      component={GetStarted}
      options={{ animation: 'fade' }}
    />
    <Stack.Screen
      name="Login"
      component={Login}
      options={{ animation: 'fade' }}
    />
    <Stack.Screen
      name="Signup"
      component={Signup}
      options={{ animation: 'fade' }}
    />
    <Stack.Screen
      name="OtpVerfiy"
      component={OtpVerfiy}
      options={{ animation: 'fade' }}
    />
    <Stack.Screen
      name="RegistrationStep3"
      component={RegistrationStep3}
      options={{ animation: 'fade' }}
    />
    <Stack.Screen
      name="RegistrationStep4"
      component={RegistrationStep4}
      options={{ animation: 'fade' }}
    />
    <Stack.Screen
      name="BenfitSummary"
      component={BenfitSummary}
      options={{ animation: 'fade' }}
    />
  </Stack.Navigator>
);

export default AuthStack;
