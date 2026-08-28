import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useSelector } from 'react-redux';
import ScreenWrapper from '../../components/ScreenWrapper';
import BoldText from '../../components/BoldText';
import NormalText from '../../components/NormalText';
import RestaurantCard from '../../components/RestaurantCard';
import { AppColors } from '../../config/Colors';
import { AppImages } from '../../config/Images';
import Icon from 'react-native-vector-icons/Ionicons';
import CouponCard from '../../components/CouponCard';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from '../../globalFunctions/Resposive_Dimensions';

const RequestTransaction = ({ navigation, route }) => {
  const selectedCategory = useSelector(state => state.app.selectedCategory);
  const { item, coupon, server, party } = route.params || {};

  const details = [
    { label: 'Member Name :', value: 'Bob Smith' },
    { label: 'Receipt Email To :', value: 'bobsmith@gmail.com' },
    { label: 'Server Name :', value: server || 'Joe' },
    { label: 'Number In Party :', value: party || '2' },
    { label: 'Date :', value: '18/03/2026' },
    { label: 'Order Placed at :', value: '11:20 AM' },
  ];

  return (
    <ScreenWrapper noPadding contentContainerStyle={{ paddingTop: responsiveHeight(2.5) }} backgroundColor="#F4F6F8">
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <TouchableOpacity style={styles.backCircle} onPress={() => navigation.goBack()}>
            <Icon name="chevron-back" size={responsiveFontSize(2.5)} color={AppColors.black} />
          </TouchableOpacity>
          <View style={{ marginLeft: responsiveWidth(3) }}>
            <NormalText title={`${selectedCategory} Restaurant`} size={1.4} color={AppColors.black} />
            <BoldText title={coupon?.title || "1 FREE Entree With A Table Of 2"} size={1.8} color={AppColors.black} />
          </View>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          {item && <RestaurantCard item={item} />}

          {/* Coupon Summary */}
          <CouponCard
            isConfirmation
            title={coupon?.title || "1 FREE Entree With A Table Of 2"}
            description={coupon?.desc || "Purchase 2 Drinks, 1 Select Appetizer, 1 Select Entree & Get A 2nd Entree for FREE"}
            code="00001"
            image={AppImages.coupon}
          />


          {/* Details Table */}
          <View style={styles.table}>
            {details.map((row, index) => (
              <View
                key={index}
                style={[
                  styles.tableRow,
                  index === details.length - 1 && { borderBottomWidth: 0 },
                ]}
              >
                <BoldText title={row.label} size={1.6} color={AppColors.black} />
                <BoldText title={row.value} size={1.6} color={AppColors.black} />
              </View>
            ))}
          </View>

          {/* Success Footer */}
          <View style={styles.footerBox}>
            <NormalText
              title="A Confirmation Email Has Been Sent To bobsmith@gmail.com And Also Texted To 123-123-1234."
              size={1.6}
              color={AppColors.black}
            />
            <BoldText title="Thank You For Using Your Dining Club!!!" size={1.6} style={{ marginTop: responsiveHeight(1) }} />
          </View>
        </ScrollView>
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: responsiveWidth(4),
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: responsiveHeight(2),
  },
  backCircle: {
    width: responsiveWidth(10),
    height: responsiveWidth(10),
    borderRadius: responsiveWidth(5),
    backgroundColor: AppColors.themeColor,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    paddingBottom: responsiveHeight(5),
  },
  table: {
    backgroundColor: '#FFE8AA', // Light yellow theme
    borderRadius: responsiveHeight(1),
    padding: responsiveHeight(1),
    marginTop: responsiveHeight(3),
    borderWidth: 1.5,
    borderColor: AppColors.themeColor,
  },
  tableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: responsiveHeight(1.8),
    borderBottomWidth: 1.5,
    borderBottomColor: AppColors.themeColor,
    paddingHorizontal: responsiveWidth(2),
  },
  footerBox: {
    backgroundColor: AppColors.themeColor,
    borderRadius: responsiveHeight(1),
    padding: responsiveHeight(2),
    marginTop: responsiveHeight(3),
  },
});

export default RequestTransaction;
