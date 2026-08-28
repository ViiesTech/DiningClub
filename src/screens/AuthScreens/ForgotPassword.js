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

const ForgotPassword = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  return (
    <ScreenWrapper backgroundColor={AppColors.white} useSafeArea>
      <AuthHeader
        title="Forgot Password"
        subtitle="Enter Your Email And Cell Number And You Will Be Sent Instructions On How To Reset Your Password"
      />
      <LineBreak val={10}/>
      <CustomInput
        label="Email"
        placeholderTextColor="#ABABAB"
        labelStyle={{
          fontWeight: '600',
          color: AppColors.black,
          marginBottom: responsiveHeight(1),
        }}
        inputContainerStyle={{ borderColor: '#ABABAB', borderWidth: 1.5 }}
        placeholder="Input Email"
        value={email}
        onChangeText={setEmail}
        style={styles.inputSpacing}
        variant="outlined"
      />
      <CustomInput
        label="Phone Number"
        placeholderTextColor="#ABABAB"
        labelStyle={{
          fontWeight: '600',
          color: AppColors.black,
          marginBottom: responsiveHeight(1),
        }}
        inputContainerStyle={{ borderColor: '#ABABAB', borderWidth: 1.5 }}
        placeholder="Phone Number"
        secureTextEntry
        value={phone}
        onChangeText={setPhone}
        style={styles.inputSpacing}
        variant="outlined"
      />
      <View style={{flex:1,justifyContent:'flex-end'}}>
      <Button
        title="Send Code"
        backgroundColor="#F5B312"
        textColor="#111111"
        onPress={() =>
          navigation.navigate('OtpVerification', { from: 'forgotPassword' })
        }
        style={styles.sendBtn}
        textStyle={styles.sendText}
      />
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  inputSpacing: {
    width: '100%',
    marginBottom: responsiveHeight(1.4),
  },
  sendBtn: {
    width: '100%',
    borderRadius: responsiveHeight(0.55),
    paddingVertical: responsiveHeight(1.5),
    marginTop: responsiveHeight(1.6),
  },
  sendText: {
    fontSize: responsiveFontSize(1.9),
    fontWeight: '600',
  },
});

export default ForgotPassword;
