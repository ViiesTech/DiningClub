import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AuthStack from './AuthStack';
import MainStack from './MainStack';
import GetStarted from '../screens/AuthScreens/GetStarted';
import Signup from '../screens/AuthScreens/Signup';
import Login from '../screens/AuthScreens/Login';
import ForgotEmail from '../screens/AuthScreens/ForgotEmail';
import OtpVerification from '../screens/AuthScreens/OtpVerification';
import OtpVerfiy from '../screens/AuthScreens/OtpVerfiy';
import ResetEmail from '../screens/AuthScreens/ResetEmail';
import EmailResetSuccessful from '../screens/AuthScreens/EmailResetSuccessful';
import ForgotPassword from '../screens/AuthScreens/ForgotPassword';
import ResetPassword from '../screens/AuthScreens/ResetPassword';
import RegistrationStep3 from '../screens/AuthScreens/RegistrationStep3';
import RegistrationStep4 from '../screens/AuthScreens/RegistrationStep4';
import PaymentConfirmation from '../screens/AuthScreens/PaymentConfirmation';
import AddToHome from '../screens/AuthScreens/AddToHome';
import BenfitSummary from '../screens/AuthScreens/BenfitSummary';

const Stack = createNativeStackNavigator();

const Routes = () => {
	return (
		<Stack.Navigator
			initialRouteName="AuthStack"
			screenOptions={{
				headerShown: false,
				animation: 'fade',
			}}
		>
			<Stack.Screen name="AuthStack" component={AuthStack} />
			<Stack.Screen name="MainStack" component={MainStack} />
		</Stack.Navigator>
	);
};

export default Routes;
