import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Image, ScrollView } from 'react-native';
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

const Thumbnails = ({ navigation }) => {
  const [viewerVisible, setViewerVisible] = useState(false);
  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  const galleryImages = [
    AppImages.fullSizeImage,
    AppImages.thumbNail1,
    AppImages.thumbNail2,
    AppImages.thumbNail3,
    AppImages.thumbNail4,
    AppImages.burger1,
    AppImages.burger2,
    AppImages.burger3,
    AppImages.burgerLarge,
    AppImages.pizza1,
    AppImages.pizza2,
    AppImages.pizza3,
    AppImages.appetizer1,
    AppImages.appetizer2,
    AppImages.appetizer3,
  ];

  const openViewer = (index) => {
    setCurrentImgIndex(index);
    setViewerVisible(true);
  };

  return (
    <ScreenWrapper noPadding contentContainerStyle={{ paddingTop: responsiveHeight(2.5) }} backgroundColor="#F4F6F8">
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backCircle} onPress={() => navigation.goBack()}>
            <Icon name="chevron-back" size={responsiveFontSize(2.5)} color={AppColors.black} />
          </TouchableOpacity>
          <BoldText title="Thumbnails" size={2.2} style={{ marginLeft: responsiveWidth(3) }} />
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.gridContent}>
          <View style={styles.thumbnailGrid}>
            {galleryImages.map((img, index) => (
              <TouchableOpacity key={index} style={styles.thumbnailItem} onPress={() => openViewer(index)}>
                <Image source={img} style={styles.thumbnailItemImg} />
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>

      <ImageView
        images={galleryImages.map(img => (typeof img === 'number' ? img : { uri: img }))}
        imageIndex={currentImgIndex}
        visible={viewerVisible}
        onRequestClose={() => setViewerVisible(false)}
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
    marginBottom: responsiveHeight(3),
  },
  backCircle: {
    width: responsiveWidth(10),
    height: responsiveWidth(10),
    borderRadius: responsiveWidth(5),
    backgroundColor: AppColors.themeColor,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gridContent: {
    paddingBottom: responsiveHeight(5),
  },
  thumbnailGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  thumbnailItem: {
    width: '48%',
    height: responsiveHeight(20),
    marginBottom: responsiveHeight(2),
    borderRadius: responsiveHeight(1.2),
    overflow: 'hidden',
    backgroundColor: AppColors.white,
    elevation: 2,
  },
  thumbnailItemImg: {
    width: '100%',
    height: '100%',
  },
});

export default Thumbnails;
