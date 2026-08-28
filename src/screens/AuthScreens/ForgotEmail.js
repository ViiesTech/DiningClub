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
import { Line } from 'react-native-svg';
import LineBreak from '../../components/LineBreak';

const ForgotEmail = ({ navigation }) => {
  const [phone, setPhone] = useState('');

  return (
    <ScreenWrapper backgroundColor={AppColors.white} useSafeArea>
      <View style={styles.wrap}>
        <AuthHeader
          title="Forgot Email"
          subtitle="Enter Your Cell Number And You Will Be Sent Instructions On How To Reset Your Email"
        />
        <LineBreak val={10} />
        <CustomInput
          label="Phone Number"
          placeholder="Phone Number"
          value={phone}
          onChangeText={setPhone}
          style={styles.inputSpacing}
          variant="outlined"
          labelStyle={{
            fontWeight: '600',
            color: AppColors.black,
            marginBottom: responsiveHeight(1),
          }}
          inputContainerStyle={{ borderColor: '#ABABAB', borderWidth: 1.5 }}
          placeholderTextColor="#ABABAB"
        />
        <View style={{ flex: 1, justifyContent: 'flex-end' }}>
          <Button
            title="Send Code"
            backgroundColor="#F5B312"
            textColor="#111111"
            onPress={() => navigation.navigate('OtpVerification')}
            style={styles.sendBtn}
            textStyle={styles.sendText}
          />
        </View>
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
  },

  title: {
    marginTop: responsiveHeight(1.6),
    fontWeight: '700',
  },
  subtitle: {
    marginTop: responsiveHeight(0.6),
    marginBottom: responsiveHeight(2.2),
    textAlign: 'center',
    lineHeight: responsiveHeight(2.1),
  },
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

export default ForgotEmail;
