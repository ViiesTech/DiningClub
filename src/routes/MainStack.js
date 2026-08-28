import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from '../screens/MainScreens/Home';
import RestaurantProfile from '../screens/MainScreens/RestaurantProfile';
import FullSizeImages from '../screens/MainScreens/FullSizeImages';
import Thumbnails from '../screens/MainScreens/Thumbnails';
import RedemptionCreation from '../screens/MainScreens/RedemptionCreation';
import RequestTransaction from '../screens/MainScreens/RequestTransaction';

const Stack = createNativeStackNavigator();

const MainStack = () => (
  <Stack.Navigator
    initialRouteName="Home"
    screenOptions={{ headerShown: false }}
  >
    <Stack.Screen
      name="Home"
      component={Home}
      options={{ animation: 'fade' }}
    />
    <Stack.Screen
      name="RestaurantProfile"
      component={RestaurantProfile}
      options={{ animation: 'slide_from_right' }}
    />
    <Stack.Screen
      name="FullSizeImages"
      component={FullSizeImages}
      options={{ animation: 'slide_from_right' }}
    />
    <Stack.Screen
      name="Thumbnails"
      component={Thumbnails}
      options={{ animation: 'slide_from_right' }}
    />
    <Stack.Screen
      name="RedemptionCreation"
      component={RedemptionCreation}
      options={{ animation: 'slide_from_right' }}
    />
    <Stack.Screen
      name="RequestTransaction"
      component={RequestTransaction}
      options={{ animation: 'slide_from_right' }}
    />
  </Stack.Navigator>
);

export default MainStack;
