/* eslint-disable react-native/no-inline-styles */
import { View, StyleSheet } from 'react-native';
import React from 'react';
import NormalText from './NormalText';
import { AppColors } from '../config/Colors';
import Button from './Button';
import { responsiveHeight } from '../globalFunctions/Resposive_Dimensions';
import { useNavigation } from '@react-navigation/native';
const AuthCard = ({title,subTitle,btn1Title,btn2Title,onBtn1Press,onBtn2Press}) => {
  const navigation = useNavigation();
  return (
    <View style={styles.card}>
      <NormalText
        title={title || "Payment Confirmation"}
        size={2.2}
        color="#111111"
        align="center"
        style={styles.cardTitle}
      />
      <View
        style={{
          borderWidth: 0.8,
          borderColor: AppColors.themeColor,
          width: '100%',
        }}
      />
      <View style={{ padding: responsiveHeight(2) }}>
        <NormalText
          title={subTitle || `Please Confirm You Understand Your Credit\nCard Will Be Charged $19.95 Every 30 Days\nIn Where You Can Cancel Anytime`}
          size={1.8}
          color="#2C2C2C"
          style={styles.cardBody}
          fontWeight="500"
        />
        <View style={{ width: '100%' }}>
          <Button
            title={btn1Title || "Confirm"}
            backgroundColor="#F5B312"
            textColor="#111111"
            onPress={onBtn1Press || (() => navigation?.navigate?.('AddToHome'))}
            style={styles.confirmBtn}
            // textStyle={styles.confirmText}
          />
          <Button
            title={btn2Title || "Not Now"}
            backgroundColor="#F5B312"
            textColor="#111111"
            onPress={onBtn2Press || (() => navigation?.navigate?.('AddToHome'))}
            style={styles.outlineBtn}
          />
        </View>
      </View>
    </View>
  );
};

export default AuthCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: AppColors.themeColorLight,
    borderRadius: responsiveHeight(1.1),
    borderWidth: 1.5,
    borderColor: AppColors.themeColor,
    paddingTop: responsiveHeight(2),
  },
  cardTitle: {
    marginTop: 0,
    fontWeight: '700',
    marginBottom: responsiveHeight(1.2),
  },
  cardBody: {
    lineHeight: responsiveHeight(2.2),
    marginBottom: responsiveHeight(2.2),
  },
  confirmBtn: {
    borderRadius: responsiveHeight(0.8),
    paddingVertical: responsiveHeight(1.5),
    marginBottom: responsiveHeight(1.2),
  },
  outlineBtn: {
    borderRadius: responsiveHeight(0.8),
    paddingVertical: responsiveHeight(1.5),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: AppColors.black,
    backgroundColor: 'transparent',
  },
});
