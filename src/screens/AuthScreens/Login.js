/* eslint-disable react-native/no-inline-styles */
import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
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

const Login = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <ScreenWrapper backgroundColor={AppColors.white}>
      <View style={styles.wrap}>
        <AuthHeader />

        <NormalText
          title="Login"
          size={2}
          color="#111111"
          style={styles.title}
        />

        <NormalText
          title="Your Dining Club Login"
          size={1.6}
          color="#2C2C2C"
          style={styles.subtitle}
        />
        <LineBreak val={2} />
        <CustomInput
          label="Email"
          labelStyle={{
            fontWeight: '600',
            color: AppColors.black,
            marginBottom: responsiveHeight(1),
          }}
          inputContainerStyle={{ borderColor: '#ABABAB', borderWidth: 1.5 }}
          placeholderTextColor="#ABABAB"
          placeholder="Input email"
          value={email}
          onChangeText={setEmail}
          style={styles.inputSpacing}
          variant="outlined"
        />
        <TouchableOpacity
          onPress={() => navigation.navigate('ForgotEmail')}
          style={styles.forgotRow}
          activeOpacity={0.8}
        >
          <NormalText
            txtDecorationLine="underline"
            title="Forgot Email?"
            size={1.5}
            fontWeight="600"
            color="#111111"
          />
        </TouchableOpacity>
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
          value={password}
          onChangeText={setPassword}
          style={styles.inputSpacing}
          variant="outlined"
        />

        <TouchableOpacity
          onPress={() => navigation.navigate('ForgotPassword')}
          style={styles.forgotRow}
          activeOpacity={0.8}
        >
          <NormalText
            txtDecorationLine="underline"
            title="Forgot Password?"
            size={1.5}
            fontWeight="600"
            color="#111111"
          />
        </TouchableOpacity>
        <View
          style={{
            flex: 1,
            justifyContent: 'flex-end',
            alignItems: 'center',
            width: '100%',
          }}
        >
          <Button
            title="Login"
            backgroundColor="#F5B312"
            textColor="#111111"
            onPress={() => navigation.navigate('MainStack', { screen: 'Home' })}
            style={styles.loginBtn}
            textStyle={styles.loginText}
          />

          <NormalText title="Or" size={1.6} color="#6B7280" mrgnTop={1} />

          <TouchableOpacity
            onPress={() => navigation.navigate('Signup')}
            activeOpacity={0.8}
            style={styles.signupRow}
          >
            <NormalText
              title="Don't have an account ? Sign up"
              size={1.6}
              fontWeight="500"
              color="#111111"
            />
          </TouchableOpacity>
        </View>
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    alignItems: 'center',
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
  forgotRow: {
    alignSelf: 'flex-end',
    // marginBottom: responsiveHeight(2.6),
  },
  loginBtn: {
    paddingVertical: responsiveHeight(1.5),
    marginTop: responsiveHeight(1.6),
  },
  loginText: {
    fontSize: responsiveFontSize(1.9),
    fontWeight: '600',
  },
  signupRow: {
    marginTop: responsiveHeight(1.2),
    marginBottom: responsiveHeight(2.4),
  },
});

export default Login;
