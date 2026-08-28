import React, { useState, useEffect, useRef } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  CodeField,
  Cursor,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import ScreenWrapper from '../../components/ScreenWrapper';
import AuthHeader from '../../components/AuthHeader';
import Button from '../../components/Button';
import NormalText from '../../components/NormalText';
import {
  responsiveHeight,
  responsiveFontSize,
  responsiveWidth,
} from '../../globalFunctions/Resposive_Dimensions';
import LineBreak from '../../components/LineBreak';
import { AppColors } from '../../config/Colors';

const CELL_COUNT = 6;

const OtpVerification = ({ navigation, route }) => {
  const [otp, setOtp] = useState('');
  const ref = useRef(null);
  const [codeFieldProps, getCellOnLayoutHandler] = useClearByFocusCell({
    value: otp,
    setValue: setOtp,
  });
  const INITIAL_SECONDS = 80; // 1:20
  const [secondsRemaining, setSecondsRemaining] = useState(INITIAL_SECONDS);
  const intervalRef = useRef(null);

  useEffect(() => {
    // start timer
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    intervalRef.current = setInterval(() => {
      setSecondsRemaining(s => {
        if (s <= 0) {
          return 0;
        }
        return s - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, []);

  const formatTime = secs => {
    const mm = Math.floor(secs / 60);
    const ss = secs % 60;
    if (mm >= 1) {
      const ssPadded = ss.toString().padStart(2, '0');
      return `${mm}:${ssPadded} min left`;
    }
    return `${ss} secs left`;
  };

  const handleResend = () => {
    if (secondsRemaining > 0) return;
    setSecondsRemaining(INITIAL_SECONDS);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    intervalRef.current = setInterval(() => {
      setSecondsRemaining(s => (s <= 0 ? 0 : s - 1));
    }, 1000);
  };

  const handlePress = () => {
    if (ref.current) {
      ref.current.blur();
      setTimeout(() => {
        ref.current.focus();
      }, 50);
    }
  };

  return (
    <ScreenWrapper>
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
                'We have sent you an SMS containing a 6 digits\nverification code. Please enter here'
              }
              subtitleStyle={styles.subtitle}
              subtitleWidth={88}
              title="Enter OTP"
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
                rootStyle={{ flex: 1, flexDirection: 'row', justifyContent: 'space-between' }}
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

            <LineBreak val={4} />
            <Button
              activeOpacity={0.85}
              backgroundColor="#F5B312"
              onPress={() => {
                const from = route?.params?.from;
                if (from === 'forgotPassword') {
                  navigation.navigate('ResetPassword');
                } else {
                  navigation.navigate('ResetEmail');
                }
              }}
              style={styles.primaryButton}
              textColor="#111111"
              textStyle={styles.primaryButtonText}
              title="Continue"
            />

            <View style={styles.rowFooter}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={handleResend}
                disabled={secondsRemaining > 0}
              >
                <NormalText
                  title="Resend code"
                  size={1.6}
                  fontWeight="500"
                  color={AppColors.black}
                />
              </TouchableOpacity>
              <NormalText
                title={formatTime(secondsRemaining)}
                size={1.6}
                color={AppColors.appGray}
              />
            </View>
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

  rowFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: responsiveHeight(1.1),
  },
});

export default OtpVerification;
