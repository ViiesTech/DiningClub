/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import ScreenWrapper from '../../components/ScreenWrapper';
import AuthHeader from '../../components/AuthHeader';
import NormalText from '../../components/NormalText';
import Button from '../../components/Button';
import { AppColors } from '../../config/Colors';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from '../../globalFunctions/Resposive_Dimensions';
import LineBreak from '../../components/LineBreak';
import AuthCard from '../../components/AuthCard';

const AddToHome = ({ navigation }) => {
  return (
    <ScreenWrapper backgroundColor={AppColors.white} scrollable>
      <View style={styles.wrap}>
        <AuthHeader subtitle="Save $500 to $1,000+ Per Month At 100's Of Sit-Down, Fast-Food, & Pizza Restaurants, Along With Numerous Other Businesses You Frequent On A Regular Basis." />
        <LineBreak val={3} />
        <Button
          title="Set Up Your Dining Club On Your Device"
          backgroundColor="#F5B312"
          textColor="#111111"
          onPress={() => {}}
          style={styles.primary}
          textStyle={styles.primaryText}
        />

        <View style={{}}>
          <AuthCard
            onBtn1Press={() => navigation.navigate('MainStack')}
            onBtn2Press={() => navigation.navigate('MainStack')}
            title="Install App To Your Home Screen"
            subTitle="Tap “Add to Home Screen” to install the app icon on your device for easy access."
            btn1Title="Add Icon to Home Screen"
          />
        </View>
        <View style={{ flex: 1, justifyContent: 'flex-end' }}>
          <NormalText
            size={1.8}
            title="Your Dining Club App Was Successfully Installed, Please Click Here To Be Taken To The Your Dining Club Home Screen"
          />
          <LineBreak val={3} />
          <Button
            title="Your Dining Club Home Screen"
            style={{ width: '100%' }}
            textStyle={styles.primaryText}
            onPress={() => navigation.navigate('MainStack')}
          />
        </View>
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    // alignItems: 'center',
  },
  lead: {
    marginTop: responsiveHeight(1.6),
    marginBottom: responsiveHeight(2.1),
    lineHeight: responsiveHeight(2.1),
  },
  primary: {
    borderRadius: responsiveHeight(0.8),
    paddingVertical: responsiveHeight(1.6),
    marginBottom: responsiveHeight(2.1),
  },
  primaryBottom: {
    width: '92%',
    borderRadius: responsiveHeight(0.8),
    paddingVertical: responsiveHeight(1.6),
    marginTop: responsiveHeight(2.6),
  },
  primaryText: {
    fontSize: responsiveFontSize(1.9),
    fontWeight: '600',
  },
  installCard: {
    backgroundColor: '#FFF3D9',
    borderRadius: responsiveHeight(1.1),
    padding: responsiveWidth(4.2),
    width: '92%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F0D9A6',
  },
  installTitle: {
    marginTop: 0,
    fontWeight: '700',
    marginBottom: responsiveHeight(1.2),
  },
  installBody: {
    lineHeight: responsiveHeight(2.1),
    marginBottom: responsiveHeight(1.8),
  },
  addIconBtn: {
    width: '85%',
    borderRadius: responsiveHeight(0.8),
    paddingVertical: responsiveHeight(1.45),
    marginBottom: responsiveHeight(1.2),
  },
  addIconText: {
    fontSize: responsiveFontSize(1.8),
    fontWeight: '600',
  },
  outlineBtn: {
    width: '85%',
    borderRadius: responsiveHeight(0.8),
    paddingVertical: responsiveHeight(1.5),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E2D3A8',
    backgroundColor: '#FFF6EA',
    marginTop: responsiveHeight(0.6),
    marginBottom: responsiveHeight(1.6),
  },
  postInstall: {
    marginTop: responsiveHeight(2.1),
    lineHeight: responsiveHeight(2.1),
    textAlign: 'center',
  },
});

export default AddToHome;
