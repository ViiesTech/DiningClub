import React from 'react';
import { ImageBackground, ScrollView, StyleSheet, View } from 'react-native';
import { useDispatch } from 'react-redux';
import ScreenWrapper from '../../components/ScreenWrapper';
import Button from '../../components/Button';
import BoldText from '../../components/BoldText';
import NormalText from '../../components/NormalText';
import { AppImages } from '../../config/Images';
import { AppColors } from '../../config/Colors';
import { setCategory } from '../../redux/slices/appSlice';
import {
  responsiveHeight,
  responsiveWidth,
} from '../../globalFunctions/Resposive_Dimensions';

const primaryButtons = [
  'Create Your Dining Club Account',
  'How Your Dining Club Works & Q&A',
  'Log into Your Account',
];

const categoryButtons = [
  'View Sit-Down Restaurants',
  'View Fast-Food Restaurants',
  'View Pizza Restaurants',
  'View Specialty Restaurants',
  'View Numerous Other Business Offers',
  'Log Out Of Your Account',
];

const GetStarted = ({ navigation }) => {
  const dispatch = useDispatch();

  const handlePrimaryAction = title => {
    if (title === 'Create Your Dining Club Account') {
      navigation.navigate('Signup');
      return;
    }

    if (title === 'Log into Your Account') {
      navigation.navigate('Login');
      return;
    }

    navigation.navigate('BenfitSummary');
  };

  const handleCategoryAction = title => {
    if (title === 'Log Out Of Your Account') {
      return;
    }

    let category = 'Sit-Down';
    if (title.includes('Fast-Food')) category = 'Fast-Food';
    else if (title.includes('Pizza')) category = 'Pizza';
    else if (title.includes('Specialty')) category = 'Specialty';
    else if (title.includes('Other Business')) category = 'Other Business';

    dispatch(setCategory(category));
    navigation.navigate('MainStack', { screen: 'Home' });
  };

  return (
    <ScreenWrapper backgroundColor={AppColors.white} noPadding>
      <ScrollView
        bounces={false}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <ImageBackground
          source={AppImages.introBanner}
          resizeMode="cover"
          style={styles.hero}
          imageStyle={styles.heroImage}
        />

        <View style={styles.body}>
          <BoldText
            title="Welcome To Your Dining Club"
            color={AppColors.black}
            size={2}
            align="center"
          />

          <NormalText
            fontWeight="500"
            title="Save $500 To $1,000+ Per Month At 100's Of Sit-Down, Fast-Food, & Pizza Restaurants, Along With Numerous Other Businesses You Frequent On A Regular Basis"
            color={AppColors.black}
            size={1.8}
            mrgnTop={1.1}
          />

          <View style={styles.buttonsGroup}>
            {primaryButtons.map(title => (
              <Button
                key={title}
                title={title}
                onPress={() => handlePrimaryAction(title)}
                activeOpacity={0.85}
                backgroundColor="#F6B512"
                textColor={AppColors.black}
                size={1.8}
                fontWeight="700"
                style={styles.actionButton}
              />
            ))}

            {categoryButtons.map(title => (
              <Button
                key={title}
                title={title}
                onPress={() => handleCategoryAction(title)}
                activeOpacity={0.85}
                backgroundColor="#F6B512"
                textColor={AppColors.black}
                size={1.8}
                fontWeight="700"
                style={styles.actionButton}
              />
            ))}
          </View>
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    paddingBottom: responsiveHeight(3),
  },
  hero: {
    // height: responsiveHeight(31.5),
    // alignItems: 'center',
    // justifyContent: 'flex-end',
    // paddingBottom: responsiveHeight(1.9),
    height: responsiveHeight(33),
  },
  heroImage: {
    borderBottomLeftRadius: responsiveHeight(2.6),
    borderBottomRightRadius: responsiveHeight(2.6),
  },
  logoCard: {
    width: responsiveWidth(49),
    height: responsiveHeight(18.4),
    borderRadius: responsiveHeight(0.7),
    backgroundColor: AppColors.white,
    alignItems: 'center',
    justifyContent: 'center',
    padding: responsiveHeight(0.55),
    shadowColor: '#000000',
    shadowOpacity: 0.22,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 6,
  },
  logo: {
    width: '100%',
    height: '100%',
    borderRadius: responsiveHeight(0.55),
  },
  body: {
    marginTop: responsiveHeight(1.8),
    paddingHorizontal: responsiveHeight(2.5),
  },
  buttonsGroup: {
    marginTop: responsiveHeight(2.3),
    gap: responsiveHeight(1.1),
  },
  actionButton: {
    minHeight: responsiveHeight(5.1),
    borderRadius: responsiveHeight(0.35),
    backgroundColor: '#F6B512',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: responsiveWidth(3.5),
    paddingVertical: responsiveHeight(1.15),
  },
});

export default GetStarted;
