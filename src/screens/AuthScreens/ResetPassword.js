/* eslint-disable react-native/no-inline-styles */
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import ScreenWrapper from '../../components/ScreenWrapper';
import AuthHeader from '../../components/AuthHeader';
import CustomInput from '../../components/CustomInput';
import Button from '../../components/Button';
import NormalText from '../../components/NormalText';
import { AppColors } from '../../config/Colors';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from '../../globalFunctions/Resposive_Dimensions';
import LineBreak from '../../components/LineBreak';

const ResetPassword = ({ navigation }) => {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  return (
    <ScreenWrapper backgroundColor={AppColors.white} useSafeArea>
      <AuthHeader title="New Password" subtitle="Create and confirm your new secure Passwords" />
      <LineBreak val={4} />
      <CustomInput
        label="Password"
        placeholderTextColor="#ABABAB"
        labelStyle={{
          fontWeight: '600',
          color: AppColors.black,
          marginBottom: responsiveHeight(1),
        }}
        inputContainerStyle={{ borderColor: '#ABABAB', borderWidth: 1.5 }}
        placeholder="Input password"
        secureTextEntry
        value={newPassword}
        onChangeText={setNewPassword}
        style={styles.inputSpacing}
        variant="outlined"
      />
      <CustomInput
        label="Confirm New Password"
        placeholderTextColor="#ABABAB"
        labelStyle={{
          fontWeight: '600',
          color: AppColors.black,
          marginBottom: responsiveHeight(1),
        }}
        inputContainerStyle={{ borderColor: '#ABABAB', borderWidth: 1.5 }}
        placeholder="Input password"
        secureTextEntry
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        style={styles.inputSpacing}
        variant="outlined"
      />
      <Button
        title="Confirm New Password"
        backgroundColor="#F5B312"
        textColor="#111111"
        onPress={() => navigation.navigate('Login')}
        style={styles.confirmBtn}
        textStyle={styles.confirmText}
      />
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({

  inputSpacing: {
    width: '100%',
    marginBottom: responsiveHeight(1.4),
  },
  confirmBtn: {
    width: '100%',
    borderRadius: responsiveHeight(0.55),
    paddingVertical: responsiveHeight(1.5),
    marginTop: responsiveHeight(1.6),
  },
  confirmText: {
    fontSize: responsiveFontSize(1.9),
    fontWeight: '600',
  },
});

export default ResetPassword;
