/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { StyleSheet, View } from 'react-native';
import ScreenWrapper from '../../components/ScreenWrapper';
import AuthHeader from '../../components/AuthHeader';
import NormalText from '../../components/NormalText';
import Button from '../../components/Button';
import Icon from 'react-native-vector-icons/Feather';
import { AppColors } from '../../config/Colors';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from '../../globalFunctions/Resposive_Dimensions';

const EmailResetSuccessful = ({ navigation }) => {
  return (
    <ScreenWrapper backgroundColor={AppColors.white} useSafeArea>
      <View style={styles.wrap}>
        <AuthHeader />
        <View style={{ alignItems: 'center' }}>
          <View style={styles.iconWrap}>
            <View style={styles.checkCircle}>
              <Icon name="check" size={responsiveFontSize(6)} color="#fff" />
            </View>
          </View>
          <NormalText
            title={`Your New Email Was\nSuccessfully Registered`}
            size={2}
            color="#111111"
            align="center"
            style={styles.message}
          />
        </View>

        <Button
          title="Back To Login"
          onPress={() => navigation.navigate('Login')}
        />
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'space-between',
    flex: 1,
  },

  iconWrap: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  checkCircle: {
    backgroundColor: AppColors.checkGreen,
    width: responsiveHeight(12),
    height: responsiveHeight(12),
    borderRadius: responsiveHeight(6),
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 6,
  },
  message: {
    marginTop: responsiveHeight(2),
    fontWeight: '700',
  },
});

export default EmailResetSuccessful;
