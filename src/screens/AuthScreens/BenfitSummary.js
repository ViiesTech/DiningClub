import React from 'react';
import {
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useDispatch } from 'react-redux';
import ScreenWrapper from '../../components/ScreenWrapper';
import Button from '../../components/Button';
import { setCategory } from '../../redux/slices/appSlice';
import { AppImages } from '../../config/Images';
import { AppColors } from '../../config/Colors';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from '../../globalFunctions/Resposive_Dimensions';
import NormalText from '../../components/NormalText';
import LineBreak from '../../components/LineBreak';

const restaurantSections = [
  {
    title: 'Sit-Down Restaurants',
    body: '(Save An Avg Of $25.00-$35.00 Per Visit) Purchase 2 Drinks, 1 Select Appetizer, 1 Entree & Then Receive A 2nd Entree For FREE. Works With A Party Of 2, 4 Or People. Unlimited Use',
  },
  {
    title: 'Fast-Food Restaurants',
    body: '(Save An Avg Of $8.00-$12.00 Per Visit) Purchase 2 Sandwiches (Or Other Outlined Individual Items) & Then Receive The 3rd FREE. In-Store Orders Only, No Drive Thru. Unlimited Use',
  },
  {
    title: 'Pizza Restaurants',
    body: '(Save An Avg Of $10.00-$30.00) Purchase 2 Pizzas (Small, Medium Or Large) & Then Receive The 3rd FREE. In-Store, Phone Orders Or Delivery If The Restaurant Offers Delivery. Unlimited Use',
  },
  {
    title: 'Other Restaurants',
    body: '(Save An Avg Of $5.00-$12.00) Purchase 2 Select Items, Get A 3rd FREE. See Individual Restaurants For Exact Offer. Unlimited Use',
  },
];

const businessOffers = [
  ['Hair Salons', '(Buy 1 Haircut, Get The 2nd Haircut FREE)'],
  ['Nail Salons', '(Buy 1 Set Of Custom Nails, Get The 2nd FREE)'],
  ['Chiropractic', '(Buy 1 Adjustment, Get The 2nd FREE)'],
  ['Dental', '(Buy 1 Dental Check Up, Get The 2nd Check Up FREE)'],
  ['Car Washes', '(Buy 1 Premium Car Wash, Get The 2nd Premium Car Wash FREE)'],
  ['Personal Training', '(Buy 1 Session, Get 1 FREE!)'],
];

const OfferCard = ({ title, body }) => {
  return (
    <View style={styles.offerCard}>
      <View style={styles.offerHeaderBadge}>
        <Text style={styles.offerHeaderText}>{title}</Text>
      </View>
      <LineBreak val={0.8} />
      <Text style={styles.offerBodyText}>{body}</Text>
    </View>
  );
};

const BenfitSummary = ({ navigation }) => {
  const dispatch = useDispatch();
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
          <NormalText
            title="Save $500 To $1,000+ Per Month At 100's Of Sit-Down, Fast-Food, & Pizza Restaurants, Along With Numerous Other Businesses You Frequent On A Regular Basis"
            size={1.8}
            fontWeight="600"
          />

          <Button
            title="Take Me To Sign Up Page"
            onPress={() => navigation.navigate('Signup')}
            activeOpacity={0.85}
            backgroundColor="#F6B512"
            textColor={AppColors.black}
            size={1.8}
            fontWeight="600"
            style={styles.primaryButton}
          />

          <View style={styles.offerList}>
            {restaurantSections.map(section => (
              <OfferCard
                key={section.title}
                title={section.title}
                body={section.body}
              />
            ))}
          </View>

          <View style={styles.buttonStack}>
            <Button
              title="Click Here For Other Business Offers Within 25 Miles Of Your Location"
              onPress={() => {
                dispatch(setCategory('Other Business'));
                navigation.navigate('MainStack', { screen: 'Home' });
              }}
              activeOpacity={0.85}
              backgroundColor={AppColors.themeColor}
              textColor={AppColors.black}
              size={1.62}
              fontWeight="600"
              style={styles.secondaryButton}
            />
            <Button
              title="Click Here To Complete Q&A"
              activeOpacity={0.85}
              backgroundColor={AppColors.themeColor}
              textColor={AppColors.black}
              size={1.72}
              fontWeight="600"
              style={styles.secondaryButton}
            />
            <Button
              title="Get One FREE Month Per Your Dining Club Referral"
              activeOpacity={0.85}
              backgroundColor={AppColors.themeColor}
              textColor={AppColors.black}
              size={1.72}
              fontWeight="600"
              style={styles.secondaryButton}
            />
          </View>

          <View style={styles.gridCard}>
            {businessOffers.map(([category, detail]) => (
              <View key={category} style={styles.gridRow}>
                <View style={styles.gridLeftCell}>
                  <Text style={styles.gridLeftText}>{category}</Text>
                </View>
                <View style={styles.gridRightCell}>
                  <Text style={styles.gridRightText}>{detail}</Text>
                </View>
              </View>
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
    height: responsiveHeight(33),
  },
  heroImage: {
    borderBottomLeftRadius: responsiveHeight(2.4),
    borderBottomRightRadius: responsiveHeight(2.4),
  },
  body: {
    paddingHorizontal: responsiveHeight(2.5),
    marginTop: responsiveHeight(1.8),
  },
  summaryText: {
    color: AppColors.black,
    fontSize: responsiveFontSize(1.42),
    lineHeight: responsiveHeight(2.15),
    textAlign: 'left',
  },
  primaryButton: {
    minHeight: responsiveHeight(4.8),
    borderRadius: responsiveHeight(0.35),
    marginTop: responsiveHeight(2),
    paddingHorizontal: responsiveWidth(3),
    paddingVertical: responsiveHeight(0.95),
  },
  offerList: {
    marginTop: responsiveHeight(1.4),
    gap: responsiveHeight(0.8),
  },
  offerCard: {
    backgroundColor: AppColors.themeColor,
    borderRadius: responsiveHeight(0.55),
    padding: responsiveHeight(1),
  },
  offerHeaderBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#111111',
    borderRadius: responsiveHeight(0.55),
    padding: responsiveHeight(0.8),
    // marginBottom: responsiveHeight(0.55),
  },
  offerHeaderText: {
    color: AppColors.themeColor,
    fontSize: responsiveFontSize(1.8),
    fontWeight: '700',
  },
  offerBodyText: {
    color: AppColors.black,
    fontSize: responsiveFontSize(1.6),
    lineHeight: responsiveHeight(1.34),
  },
  buttonStack: {
    marginTop: responsiveHeight(1.4),
    gap: responsiveHeight(0.95),
  },
  secondaryButton: {
    minHeight: responsiveHeight(4.7),
    borderRadius: responsiveHeight(0.35),
    paddingHorizontal: responsiveWidth(3),
    paddingVertical: responsiveHeight(0.9),
  },
  gridCard: {
    marginTop: responsiveHeight(1.5),
    borderWidth: 1.5,
    borderColor: AppColors.themeColor,
    borderRadius: responsiveHeight(1),
    backgroundColor: '#FAE9B9',
  },
  gridRow: {
    flexDirection: 'row',
    minHeight: responsiveHeight(4.3),
  },
  gridLeftCell: {
    width: '34%',
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderColor: AppColors.themeColor,
    justifyContent: 'center',
    paddingHorizontal: responsiveWidth(1.7),
    paddingVertical: responsiveHeight(0.7),
    backgroundColor: '#FAE9B9',
  },
  gridRightCell: {
    flex: 1,
    borderBottomWidth: 1,
    borderColor: AppColors.themeColor,
    justifyContent: 'center',
    paddingHorizontal: responsiveWidth(1.8),
    paddingVertical: responsiveHeight(0.7),
  },
  gridLeftText: {
    color: AppColors.black,
    fontSize: responsiveFontSize(1.8),
    fontWeight: '600',
  },
  gridRightText: {
    color: AppColors.black,
    fontSize: responsiveFontSize(1.6),
    lineHeight: responsiveHeight(1.35),
  },
});

export default BenfitSummary;
