import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Image } from 'react-native';
import ScreenWrapper from '../../components/ScreenWrapper';
import BoldText from '../../components/BoldText';
import { AppColors } from '../../config/Colors';
import { AppImages } from '../../config/Images';
import Icon from 'react-native-vector-icons/Ionicons';
import ImageView from "react-native-image-viewing";
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from '../../globalFunctions/Resposive_Dimensions';
import Button from '../../components/Button';
import LineBreak from '../../components/LineBreak';

const FullSizeImages = ({ navigation }) => {
  const [visible, setIsVisible] = useState(false);

  const images = [AppImages.fullSizeImage].map(img => (typeof img === 'number' ? img : { uri: img }));

  return (
    <ScreenWrapper noPadding contentContainerStyle={{ paddingTop: responsiveHeight(2.5) }} backgroundColor="#F4F6F8">
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backCircle} onPress={() => navigation.goBack()}>
            <Icon name="chevron-back" size={responsiveFontSize(2.5)} color={AppColors.black} />
          </TouchableOpacity>
          <BoldText title="Full Size Images" size={2.2} style={{ marginLeft: responsiveWidth(3) }} />
        </View>
        <View style={{ flex: 0.9, justifyContent: 'center' }}>
          <TouchableOpacity onPress={() => setIsVisible(true)} style={styles.fullImgWrapper}>
            <Image source={AppImages.fullSizeImage} style={styles.galleryFullImg} resizeMode="cover" />
          </TouchableOpacity>

          {/* <TouchableOpacity style={styles.locationTag} onPress={() => setIsVisible(true)}>
          <BoldText title="Front Dining Room" size={1.8} color={AppColors.black} />
        </TouchableOpacity> */}
          <LineBreak val={3} />
          <Button
            title="Front Dining Room"
            variant="outlined"
            size="large"
          />
        </View>
      </View>

      <ImageView
        images={images}
        imageIndex={0}
        visible={visible}
        onRequestClose={() => setIsVisible(false)}
      />
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: responsiveWidth(4),
    paddingTop: responsiveHeight(2),
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsiveHeight(4),
  },
  backCircle: {
    width: responsiveWidth(10),
    height: responsiveWidth(10),
    borderRadius: responsiveWidth(5),
    backgroundColor: AppColors.themeColor,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullImgWrapper: {
    width: '100%',
    height: responsiveHeight(50),
    borderRadius: responsiveHeight(1.5),
    overflow: 'hidden',
    backgroundColor: AppColors.white,
    elevation: 3,
  },
  galleryFullImg: {
    width: '100%',
    height: '100%',
  },
  locationTag: {
    backgroundColor: AppColors.themeColor,
    paddingVertical: responsiveHeight(1.5),
    borderRadius: responsiveHeight(0.8),
    alignItems: 'center',
    marginTop: responsiveHeight(2),
  },
});

export default FullSizeImages;
