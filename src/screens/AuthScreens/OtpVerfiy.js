import React, { useState, useRef } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from 'react-native';
import {
  CodeField,
  Cursor,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import ScreenWrapper from '../../components/ScreenWrapper';
import AuthHeader from '../../components/AuthHeader';
import Button from '../../components/Button';
import {
  responsiveHeight,
  responsiveFontSize,
  responsiveWidth,
} from '../../globalFunctions/Resposive_Dimensions';

const CELL_COUNT = 6;

const OtpVerfiy = ({ navigation }) => {
  const [otp, setOtp] = useState('');
  const ref = useRef(null);
  const [codeFieldProps, getCellOnLayoutHandler] = useClearByFocusCell({
    value: otp,
    setValue: setOtp,
  });

  const handlePress = () => {
    if (ref.current) {
      ref.current.blur();
      setTimeout(() => {
        ref.current.focus();
      }, 50);
    }
  };

  return (
    <ScreenWrapper backgroundColor="#FFFFFF">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={
          Platform.OS === 'ios' ? responsiveHeight(1.5) : 0
        }
        style={styles.container}
      >
        <View style={styles.topSection}>
          <View>
            <AuthHeader
              subtitle={
                'Please enter in the 6 digit confirmation number\ntexted to the number ending in 2345* and/or\nemailed to bobsmith@gmail.com'
              }
              subtitleStyle={styles.subtitle}
              subtitleWidth={88}
              title="Account Confirmation"
              titleStyle={styles.title}
            />

            <TouchableOpacity
              activeOpacity={1}
              onPress={handlePress}
              style={styles.codeFieldRoot}
            >
              <CodeField
                ref={ref}
                {...codeFieldProps}
                autoComplete={Platform.select({
                  android: 'sms-otp',
                  default: 'one-time-code',
                })}
                cellCount={CELL_COUNT}
                keyboardType="number-pad"
                onChangeText={setOtp}
                rootStyle={{
                  flex: 1,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}
                textContentType="oneTimeCode"
                value={otp}
                renderCell={({ index, symbol, isFocused }) => {
                  const isAccent = index >= 2;

                  return (
                    <View
                      key={index}
                      onLayout={getCellOnLayoutHandler(index)}
                      style={[
                        styles.codeCell,
                        isAccent ? styles.codeCellAccent : styles.codeCellNeutral,
                        isFocused ? styles.codeCellFocused : null,
                      ]}
                    >
                      <Text style={styles.codeCellText}>
                        {symbol || (isFocused ? <Cursor /> : '')}
                      </Text>
                    </View>
                  );
                }}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.footer}>
            <Button
              activeOpacity={0.85}
              backgroundColor="#F5B312"
              onPress={() => navigation.navigate('RegistrationStep3')}
              style={styles.primaryButton}
              textColor="#111111"
              textStyle={styles.primaryButtonText}
              title="Click Here To Go To Step 3 of 4"
            />
          </View>
        </View>
      </KeyboardAvoidingView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topSection: {
    flex: 1,
    justifyContent: 'space-between',
  },
  title: {
    marginTop: responsiveHeight(1.7),
  },
  subtitle: {
    lineHeight: responsiveHeight(2.4),
    marginTop: responsiveHeight(1.1),
  },
  codeFieldRoot: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: responsiveHeight(6.6),
    width: '100%',
    height: responsiveHeight(5.1),
  },
  codeCell: {
    alignItems: 'center',
    borderRadius: responsiveHeight(0.72),
    borderWidth: 1,
    height: responsiveHeight(5.1),
    justifyContent: 'center',
    width: responsiveWidth(13.4),
  },
  codeCellNeutral: {
    borderColor: '#8895A7',
  },
  codeCellAccent: {
    borderColor: '#F3B311',
  },
  codeCellFocused: {
    borderWidth: 1.4,
  },
  codeCellText: {
    color: '#111111',
    fontSize: responsiveFontSize(1.95),
    fontWeight: '500',
    textAlign: 'center',
  },
  primaryButton: {
    borderRadius: responsiveHeight(0.55),
    minHeight: responsiveHeight(5.2),
    paddingHorizontal: responsiveWidth(3),
    paddingVertical: 0,
  },
  primaryButtonText: {
    fontWeight: '500',
  },
  footer: {
    width: '100%',
  },
});

export default OtpVerfiy;
