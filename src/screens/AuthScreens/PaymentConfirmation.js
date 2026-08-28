/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { StyleSheet, View } from 'react-native';
import ScreenWrapper from '../../components/ScreenWrapper';
import AuthHeader from '../../components/AuthHeader';
import NormalText from '../../components/NormalText';
import Button from '../../components/Button';
import { AppColors } from '../../config/Colors';
import {
  responsiveFontSize,
  responsiveHeight,
} from '../../globalFunctions/Resposive_Dimensions';
import AuthCard from '../../components/AuthCard';
const PaymentConfirmation = ({ navigation }) => {
  return (
    <ScreenWrapper backgroundColor={AppColors.white}>
      <View style={styles.wrap}>
        <AuthHeader containerStyle={styles.header} />
        <View style={{ flex: 1, justifyContent: 'center' }}>
          <AuthCard />
        </View>
        <Button
          onPress={() => navigation.navigate('MainStack', { screen: 'Home' })}
          title="Your Dining Club Home Screen"
          style={{ width: '100%' }}
        />
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    width: '100%',
  },
  header: {
    alignItems: 'center',
  },
  confirmText: {
    fontSize: responsiveFontSize(1.9),
    fontWeight: '600',
  },
});

export default PaymentConfirmation;
