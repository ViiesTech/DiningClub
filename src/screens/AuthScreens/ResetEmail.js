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

const ResetEmail = ({ navigation }) => {
  const [alternateEmail, setAlternateEmail] = useState('');
  const [lastPassword, setLastPassword] = useState('');

  return (
    <ScreenWrapper backgroundColor={AppColors.white} useSafeArea>
      <View style={styles.wrap}>
        <AuthHeader
          title="New Email"
          subtitle="Create and confirm your new secure Email"
        />
        <LineBreak val={4} />
        <CustomInput
          label="Alternate Email"
          placeholder="Input email"
          value={alternateEmail}
          onChangeText={setAlternateEmail}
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

        <CustomInput
          label="Last Password"
          placeholder="Input password"
          secureTextEntry
          value={lastPassword}
          onChangeText={setLastPassword}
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

        <Button
          title="Confirm Alternate Email"
          backgroundColor="#F5B312"
          textColor="#111111"
          onPress={() => navigation.navigate('EmailResetSuccessful')}
        />
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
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
});

export default ResetEmail;
