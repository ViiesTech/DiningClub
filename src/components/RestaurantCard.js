import React from 'react';
import { View, StyleSheet, Image, TouchableOpacity } from 'react-native';
import NormalText from './NormalText';
import BoldText from './BoldText';
import SvgIcon from './SvgIcon';
import { AppIcons } from '../config/Icons';
import { AppImages } from '../config/Images';
import { AppColors } from '../config/Colors';
import { responsiveHeight, responsiveWidth } from '../utils/helperFunctions';
import { Rating } from 'react-native-ratings';

const IconButton = ({ icon, onPress, size = 17, style, isBg = true }) => (
  <TouchableOpacity
    onPress={onPress}
    style={[isBg ? styles.iconBtnBg : styles.iconBtn, style]}
    activeOpacity={onPress ? 0.8 : 1}
  >
    <SvgIcon icon={icon} width={size} height={size} />
  </TouchableOpacity>
);

const RestaurantCard = ({ item, onPress }) => {
  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={onPress ? 0.9 : 1}
      onPress={onPress}
    >
      <View style={styles.mainContent}>
        <Image source={item.image || AppImages.RoseGolden} />
        <View style={styles.cardBody}>
          {/* Header Row */}
          <View style={styles.cardHeader}>
            <BoldText title={item.title} size={2.1} />
          </View>

          {/* Address & Google Ratings */}
          <View style={styles.addressRow}>
            <View style={styles.addressLeft}>
              <SvgIcon icon={AppIcons.locPinTheme} width={16} height={16} style={{ marginTop: 2 }} />
              <View style={{ flex: 1, marginLeft: 4 }}>
                <NormalText title={item.address} size={1.4} color={AppColors.appGray} />
              </View>
            </View>
            <Image source={AppImages.googleRatings} />
          </View>

          {/* Tags Rows */}
          <View style={styles.tagsContainer}>
            <View style={styles.tagRow}>
              {item.tags?.map((t, i) => (
                <View key={`tag-${i}`} style={[styles.tag, styles.grayTag]}>
                  <BoldText title={t} size={1.4} color={AppColors.black} />
                </View>
              ))}
            </View>
            <View style={styles.tagRow}>
              {item.features?.map((f, i) => (
                <View key={`feature-${i}`} style={[styles.tag, styles.yellowTag]}>
                  <BoldText title={f} size={1.4} color={AppColors.black} />
                </View>
              ))}
            </View>
          </View>


          {/* Footer Row */}
        </View>
      </View>
      <View style={styles.separator} />

      {/* Action Icons Row */}
      <View style={styles.iconRow}>
        <View style={styles.distanceBadge}>
          <IconButton icon={AppIcons.locPin} />
          <BoldText
            title={item.distance}
            size={1.5}
            color={AppColors.black}
            style={{ marginLeft: 4 }}
          />
        </View>
        <View style={styles.iconRowRight}>
          <IconButton icon={AppIcons.petFoot} />
          <IconButton icon={AppIcons.clock} />
          <IconButton icon={AppIcons.eye} />
          <IconButton icon={AppIcons.world} />
          <IconButton icon={AppIcons.heart} />
        </View>
      </View>

      <View style={styles.separator} />
      <View style={styles.footerRow}>
        <View style={styles.phoneArea}>
          <SvgIcon icon={AppIcons.phone} width={17} height={17} />
          <NormalText
            title={item.phone}
            size={1.6}
            color={AppColors.black}
            style={{ marginLeft: 4 }}
          />
        </View>
        <View style={{ flexDirection: 'row', alignItems: "center", gap: responsiveHeight(1) }}>
          <Image source={item.thumbnail || AppImages.logoSmall} style={styles.thumb} resizeMode="contain" />
          <View style={styles.ratingArea}>
            <Rating
              readonly
              startingValue={5}
              imageSize={18}
              tintColor={AppColors.white}
            />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};


const styles = StyleSheet.create({
  mainContent: {
    flexDirection: 'row',
  },
  card: {
    flex: 1,
    backgroundColor: AppColors.white,
    borderRadius: responsiveHeight(1.5),
    padding: responsiveHeight(1.2),
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    // width: '100%',
  },

  cardBody: {
    // flex: 1,
    marginLeft: responsiveWidth(3),
    // justifyContent: 'space-between',
  },
  iconRowRight: {
    flexDirection: 'row',
    alignSelf: 'flex-end',
    gap: responsiveHeight(1)
    // justifyContent: 'space-between',
    // width: '100%',
  },
  cardHeader: {
    marginBottom: responsiveHeight(0.3),
  },
  addressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginVertical: responsiveHeight(0.6),
  },
  addressLeft: {
    flexDirection: 'row',
    flex: 1,
    paddingRight: responsiveWidth(1),
  },

  tagsContainer: {
    marginBottom: responsiveHeight(0.5),
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: responsiveHeight(0.5),
    gap: responsiveHeight(1)
  },
  tag: {
    paddingHorizontal: responsiveWidth(1.5),
    paddingVertical: responsiveHeight(0.3),
    borderRadius: responsiveHeight(0.5),
    marginRight: responsiveWidth(1.5),
  },
  grayTag: {
    backgroundColor: '#E5E7EB',
  },
  yellowTag: {
    backgroundColor: AppColors.themeColor,
  },
  separator: {
    height: 1.5,
    backgroundColor: '#E4E4E4',
    width: '100%',
    marginVertical: responsiveHeight(1),
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  distanceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: responsiveHeight(0.5),
  },
  iconBtnBg: {
    backgroundColor: AppColors.themeColor,
    padding: responsiveHeight(0.9),
    paddingHorizontal: responsiveWidth(1.8),
    borderRadius: responsiveHeight(0.5),
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBtn: {
    padding: responsiveHeight(0.4),
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  phoneArea: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: responsiveHeight(1)
  },
  thumb: {
    width: responsiveHeight(3),
    height: responsiveHeight(3),
  },
  ratingArea: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
});

export default RestaurantCard;
