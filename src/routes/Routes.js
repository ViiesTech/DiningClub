import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import GetStarted from '../screens/AuthScreens/GetStarted';
import Signup from '../screens/AuthScreens/Signup';
import Login from '../screens/AuthScreens/Login';
import OtpVerfiy from '../screens/AuthScreens/OtpVerfiy';
import RegistrationStep3 from '../screens/AuthScreens/RegistrationStep3';
import RegistrationStep4 from '../screens/AuthScreens/RegistrationStep4';
import BenfitSummary from '../screens/AuthScreens/BenfitSummary';

const Stack = createNativeStackNavigator();

const Routes = () => {
	return (
		<Stack.Navigator
			initialRouteName="GetStarted"
			screenOptions={{
				headerShown: false,
				animation: 'fade',
			}}
		>
			<Stack.Screen name="GetStarted" component={GetStarted} />
			<Stack.Screen name="Signup" component={Signup} />
			<Stack.Screen name="Login" component={Login} />
			<Stack.Screen name="OtpVerfiy" component={OtpVerfiy} />
			<Stack.Screen name="RegistrationStep3" component={RegistrationStep3} />
			<Stack.Screen name="RegistrationStep4" component={RegistrationStep4} />
			<Stack.Screen name="BenfitSummary" component={BenfitSummary} />
		</Stack.Navigator>
	);
};

export default Routes;
