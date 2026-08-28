import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import GetStarted from '../screens/AuthScreens/GetStarted';
import Login from '../screens/AuthScreens/Login';
import Signup from '../screens/AuthScreens/Signup';
import ForgotEmail from '../screens/AuthScreens/ForgotEmail';
import OtpVerification from '../screens/AuthScreens/OtpVerification';
import OtpVerfiy from '../screens/AuthScreens/OtpVerfiy';
import ResetEmail from '../screens/AuthScreens/ResetEmail';
import EmailResetSuccessful from '../screens/AuthScreens/EmailResetSuccessful';
import ForgotPassword from '../screens/AuthScreens/ForgotPassword';
import ResetPassword from '../screens/AuthScreens/ResetPassword';
import BenfitSummary from '../screens/AuthScreens/BenfitSummary';
import RegistrationStep3 from '../screens/AuthScreens/RegistrationStep3';
import RegistrationStep4 from '../screens/AuthScreens/RegistrationStep4';
import PaymentConfirmation from '../screens/AuthScreens/PaymentConfirmation';
import AddToHome from '../screens/AuthScreens/AddToHome';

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
      name="ForgotEmail"
      component={ForgotEmail}
      options={{ animation: 'fade' }}
    />
    <Stack.Screen
      name="OtpVerification"
      component={OtpVerification}
      options={{ animation: 'fade' }}
    />
    <Stack.Screen
      name="ForgotPassword"
      component={ForgotPassword}
      options={{ animation: 'fade' }}
    />
    <Stack.Screen
      name="ResetPassword"
      component={ResetPassword}
      options={{ animation: 'fade' }}
    />
    <Stack.Screen
      name="ResetEmail"
      component={ResetEmail}
      options={{ animation: 'fade' }}
    />
    <Stack.Screen
      name="EmailResetSuccessful"
      component={EmailResetSuccessful}
      options={{ animation: 'fade' }}
    />
    <Stack.Screen
      name="PaymentConfirmation"
      component={PaymentConfirmation}
      options={{ animation: 'fade' }}
    />
    <Stack.Screen
      name="AddToHome"
      component={AddToHome}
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
