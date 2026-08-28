import React from 'react';
import { View, StyleSheet, TouchableOpacity, Image } from 'react-native';
import BoldText from './BoldText';
import NormalText from './NormalText';
import { AppColors } from '../config/Colors';
import { AppImages } from '../config/Images';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from '../globalFunctions/Resposive_Dimensions';

const CouponCard = ({
  title,
  description,
  image = AppImages.coupon,
  onPress,
  isConfirmation = false,
  code = "",
  containerStyle,
}) => {
  if (isConfirmation) {
    return (
      <View style={[styles.couponSummary, containerStyle]}>
        <View style={styles.topRow}>
          <Image source={image} style={styles.sumImg} />
          <View style={styles.infoCol}>
            <View style={styles.couponTitleBg}>
              <BoldText title={title} size={1.8} color={AppColors.themeColor} />
            </View>
            <NormalText title={description} size={1.5} color={AppColors.black} style={styles.couponDesc} />
          </View>
        </View>

        <View style={styles.bottomSection}>
          <BoldText title={code} size={2.5} color={AppColors.black} style={styles.codeText} />
          <NormalText
            title="Please Show This Confirmation # To Your Server"
            size={1.4}
            color={AppColors.black}
            style={styles.instructionText}
          />
        </View>

        <Image source={AppImages.logoSmall} style={styles.confirmationLogo} />
      </View>
    );
  }

  return (
    <TouchableOpacity style={[styles.couponCard, containerStyle]} onPress={onPress}>
      <Image source={image} style={styles.couponImg} />
      <View style={styles.couponInfo}>
        <View style={styles.couponTitleBg}>
          <BoldText title={title} size={1.6} color={AppColors.themeColor} />
        </View>
        <NormalText title={description} size={1.4} color={AppColors.black} style={styles.couponDesc} />
      </View>
      <Image source={AppImages.logoSmall} style={styles.couponLogo} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  // Redeem Offer Tab Styles
  couponCard: {
    backgroundColor: AppColors.themeColor,
    borderRadius: responsiveHeight(1.2),
    padding: responsiveHeight(1.2),
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsiveHeight(3.5),
    position: 'relative',
    elevation: 3,
  },
  couponImg: {
    // width: responsiveWidth(20),
    // height: responsiveWidth(18),
    // borderRadius: responsiveHeight(0.8),
  },
  couponInfo: {
    flex: 1,
    marginLeft: responsiveWidth(3),
    justifyContent: 'center',
  },
  couponTitleBg: {
    backgroundColor: AppColors.black,
    paddingVertical: responsiveHeight(0.4),
    paddingHorizontal: responsiveWidth(2.5),
    borderRadius: responsiveHeight(0.5),
    alignSelf: 'flex-start',
  },
  couponDesc: {
    marginTop: responsiveHeight(0.8),
    fontWeight: '500',
    lineHeight: responsiveHeight(2.1),
  },
  couponLogo: {
    width: responsiveWidth(10),
    height: responsiveWidth(10),
    position: 'absolute',
    right: responsiveHeight(1.5),
    bottom: -responsiveHeight(3.2),
    borderRadius: responsiveHeight(0.5),
    backgroundColor: AppColors.white,
    borderWidth: 1,
    borderColor: '#EFEFEF',
  },

  // Confirmation View Styles
  couponSummary: {
    backgroundColor: AppColors.themeColor,
    borderRadius: responsiveHeight(1.5),
    padding: responsiveHeight(1.8),
    marginTop: responsiveHeight(3),
    elevation: 3,
    position: 'relative',
    marginBottom: responsiveHeight(2.5), // Space for sticking out logo
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  sumImg: {
    // width: responsiveWidth(26),
    // height: responsiveWidth(22),
    borderRadius: responsiveHeight(1),
  },
  infoCol: {
    marginLeft: responsiveWidth(3.5),
    flex: 1,
  },
  bottomSection: {
    marginTop: responsiveHeight(2),
  },
  codeText: {
    fontWeight: '700',
  },
  instructionText: {
    marginTop: responsiveHeight(0.5),
    fontWeight: '500',
  },
  confirmationLogo: {
    width: responsiveWidth(11),
    height: responsiveWidth(11),
    position: 'absolute',
    right: responsiveHeight(1.5),
    bottom: -responsiveHeight(2.5),
    borderRadius: responsiveHeight(0.5),
    backgroundColor: AppColors.white,
    borderWidth: 1.5,
    borderColor: '#EFEFEF',
    zIndex: 10,
  },
});

export default CouponCard;
