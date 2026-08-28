import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Modal,
} from 'react-native';
import { useSelector } from 'react-redux';
import ScreenWrapper from '../../components/ScreenWrapper';
import NormalText from '../../components/NormalText';
import BoldText from '../../components/BoldText';
import AuthHeader from '../../components/AuthHeader';
import RestaurantCard from '../../components/RestaurantCard';
import CouponCard from '../../components/CouponCard';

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

const TABS = ['About', 'Redeem Offer', 'Menus', 'Images'];

const TIMING_DATA = [
  { day: 'Monday', hours: '07:00 AM - 09:00 PM' },
  { day: 'Tuesday', hours: '07:00 AM - 09:00 PM' },
  { day: 'Wednesday', hours: '07:00 AM - 09:00 PM' },
  { day: 'Thursday', hours: '07:00 AM - 09:00 PM' },
  { day: 'Friday', hours: '07:00 AM - 09:00 PM' },
  { day: 'Saturday', hours: '07:00 AM - 09:00 PM' },
  { day: 'Sunday', hours: '07:00 AM - 09:00 PM' },
];

const MENU_SECTIONS = {
  'Appetizer Selections': {
    title: 'Appetizer Choices For Your Dining Club',
    category: 'Appetizer List (3)',
    items: [
      { id: 1, title: 'Tomato-Peach', price: '$50.00', image: AppImages.appetizer1 },
      { id: 2, title: 'Charcuterie Board', price: '$50.00', image: AppImages.appetizer2 },
      { id: 3, title: 'Spinach Soup', price: '$50.00', image: AppImages.appetizer3 },
    ]
  },
  'Entree Selections': {
    title: 'Entree Selections For Your Dining Club',
    category: 'Burger (4)',
    items: [
      { id: 4, title: 'Chicken Burger', price: '$50.00', image: AppImages.burger1 },
      { id: 5, title: 'Chicken Burger', price: '$50.00', image: AppImages.burger2 },
      { id: 6, title: 'Chicken Burger', price: '$50.00', image: AppImages.burger3 },
      { id: 7, title: 'Chicken Burger', price: '$50.00', image: AppImages.burgerLarge },
    ]
  },
  'FREE Menu Selections': {
    title: 'FREE Menu Selections For Your Dining Club',
    category: 'Burger (4)',
    items: [
      { id: 8, title: 'Chicken Burger', price: '$50.00', image: AppImages.burger1 },
      { id: 9, title: 'Chicken Burger', price: '$50.00', image: AppImages.burger2 },
      { id: 10, title: 'Chicken Burger', price: '$50.00', image: AppImages.burger3 },
      { id: 11, title: 'Chicken Burger', price: '$50.00', image: AppImages.burgerLarge },
    ]
  },
  'Full Menu': {
    title: 'Our Full Restaurant Menu',
    category: 'Burger (4)',
    items: [
      { id: 7, title: 'Chicken Burger', price: '$50.00', image: AppImages.burger1, hasOverlay: true },
      { id: 8, title: 'Chicken Burger', price: '$50.00', image: AppImages.burger2 },
      { id: 9, title: 'Chicken Burger', price: '$50.00', image: AppImages.burger3 },
      { id: 10, title: 'Chicken Burger', price: '$50.00', image: AppImages.burgerLarge },
    ]
  }
};

const RestaurantProfile = ({ navigation, route }) => {
  const selectedCategory = useSelector(state => state.app.selectedCategory);
  const { item } = route.params || {};
  const [activeTab, setActiveTab] = useState('About');
  const [activeSubTab, setActiveSubTab] = useState('Full Menu');
  const [isExpanded, setIsExpanded] = useState(false);
  const [imageTabMode, setImageTabMode] = useState('Feed');

  const [viewerVisible, setViewerVisible] = useState(false);
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const [showAuthModal, setShowAuthModal] = useState(true);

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

  // Get current menu data based on sub-tab
  const currentMenu = MENU_SECTIONS[activeSubTab] || MENU_SECTIONS['Full Menu'];

  const renderTab = (tab) => {
    const isActive = activeTab === tab;
    return (
      <TouchableOpacity
        key={tab}
        onPress={() => setActiveTab(tab)}
        style={[styles.tab, isActive && styles.activeTab]}
      >
        <NormalText
          title={tab}
          size={1.6}
          color={isActive ? AppColors.black : AppColors.gray}
        />
      </TouchableOpacity>
    );
  };

  const renderSubTab = (title) => {
    const isActive = activeSubTab === title;
    return (
      <TouchableOpacity
        onPress={() => setActiveSubTab(title)}
        style={[styles.subTab, isActive && styles.activeSubTab]}
      >
        <BoldText title={title} size={1.4} color={AppColors.black} />
      </TouchableOpacity>
    );
  };

  return (
    <ScreenWrapper noPadding backgroundColor="#F4F6F8">
      <View style={styles.container}>
        <AuthHeader
          title={`${selectedCategory} Restaurant Profile`}
          showBackButton={true}
          onPressBack={() => navigation.goBack()}
          containerStyle={styles.header}
        />

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          {/* Tabs */}
          <View style={styles.tabsContainer}>
            {TABS.map(renderTab)}
          </View>

          {activeTab === 'About' && (
            <>
              {/* Restaurant Summary Card */}
              {item && <RestaurantCard item={item} />}

              {/* Description Section */}
              <View style={styles.descriptionSection}>
                {!isExpanded && (
                  <TouchableOpacity
                    style={styles.expandBtn}
                    onPress={() => setIsExpanded(true)}
                  >
                    <BoldText
                      title={'View Complete Restaurant Description'}
                      size={1.8}
                      color={AppColors.black}
                    />
                  </TouchableOpacity>
                )}

                {isExpanded && <BoldText title={'Complete Restaurant Description'} size={2.1} style={styles.sectionTitle} />}

                <NormalText
                  title={
                    isExpanded
                      ? 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur?'
                      : 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.'
                  }
                  size={1.6}
                  color={AppColors.black}
                  style={styles.descriptionText}
                />

                {isExpanded && (
                  /* Timing Card */
                  <View style={styles.timingCard}>
                    <View style={styles.timingHeader}>
                      <BoldText title={'Day'} size={1.8} />
                      <BoldText title={'Hours'} size={1.8} />
                    </View>
                    {TIMING_DATA.map((row, index) => (
                      <View key={index} style={styles.timingRow}>
                        <NormalText title={row.day} size={1.6} color={AppColors.black} />
                        <NormalText title={row.hours} size={1.6} color={AppColors.black} />
                      </View>
                    ))}
                  </View>
                )}
              </View>
            </>
          )}

          {activeTab === 'Redeem Offer' && (
            <View style={styles.redeemContainer}>
              <View style={styles.instructionBox}>
                <NormalText
                  title={'Please Click On The Offer You Would Like To Redeem When Present At The Restaurant Or Business So You Can Show The Transaction Redemption # To Your Server Or Staff Member'}
                  size={1.6}
                  color={AppColors.black}
                />
              </View>

              {item && [
                { title: '1 FREE Entree With A Table Of 2', desc: 'Purchase 2 Drinks, 1 Select Appetizer, 1 Select Entree & Get A 2nd Entree for FREE' },
                { title: '2 FREE Entrees With A Table Of 4', desc: 'Purchase 4 Drinks, 2 Select Appetizer, 2 Select Entree & Get A 2 Entrees for FREE' },
                { title: '3 FREE Entrees With A Table Of 6', desc: 'Purchase 6 Drinks, 3 Select Appetizer, 3 Select Entrees & Get A 3 Entrees for FREE' },
              ].map((coupon, index) => (
                <CouponCard
                  key={index}
                  title={coupon.title}
                  description={coupon.desc}
                  onPress={() => navigation.navigate('RedemptionCreation', { item, coupon })}
                />
              ))}
            </View>
          )}

          {activeTab === 'Menus' && (
            <View style={styles.menuContainer}>
              <View style={styles.subTabsGrid}>
                <View style={styles.subTabsRow}>
                  {renderSubTab('Appetizer Selections')}
                  {renderSubTab('Entree Selections')}
                </View>
                <View style={styles.subTabsRow}>
                  {renderSubTab('FREE Menu Selections')}
                  {renderSubTab('Full Menu')}
                </View>
              </View>

              <View style={styles.menuTitleBar}>
                <BoldText title={currentMenu.title} size={1.8} color={AppColors.black} />
              </View>

              <View style={styles.menuItemHeader}>
                <BoldText title={'Menu Item'} size={1.8} color={AppColors.black} />
                <BoldText title={'Price'} size={1.8} color={AppColors.black} />
              </View>

              <View style={styles.categoryDropdown}>
                <BoldText title={currentMenu.category} size={1.8} color={AppColors.black} />
                <Icon name="chevron-down" size={responsiveFontSize(2.5)} color={AppColors.black} />
              </View>

              {currentMenu.items.map((item, index) => (
                <View key={index} style={styles.menuCard}>
                  <View style={styles.menuImgContainer}>
                    <Image source={item.image} style={styles.menuItemImg} />
                    {item.hasOverlay && (
                      <View style={styles.viewedOverlay}>
                        <Icon name="eye" size={responsiveFontSize(3.5)} color={AppColors.themeColor} />
                      </View>
                    )}
                  </View>
                  <View style={styles.menuInfoContainer}>
                    <View style={styles.menuInfoTop}>
                      <BoldText title={item.title} size={1.8} color={AppColors.black} />
                      <BoldText title={item.price} size={1.8} color={AppColors.black} />
                    </View>
                    <NormalText
                      title={'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo.'}
                      size={1.3}
                      color={AppColors.black}
                    />
                  </View>
                </View>
              ))}

              <View style={styles.itemDescBtn}>
                <BoldText title={'Item Description'} size={1.8} color={AppColors.black} />
              </View>
            </View>
          )}


          {activeTab === 'Images' && (
            <View style={{ flex: 1 }}>
              <ScrollView contentContainerStyle={styles.fullSizeContainer}>
                {item && <RestaurantCard item={item} />}
                <View style={{ flex: 1 }}>
                  <View style={styles.imgModeButtons}>
                    <TouchableOpacity style={styles.modeBtn} onPress={() => navigation.navigate('FullSizeImages')}>
                      <BoldText title={'Full Size Images'} size={1.6} color={AppColors.black} />
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.modeBtn, { marginHorizontal: responsiveWidth(2) }]} onPress={() => navigation.navigate('Thumbnails')}>
                      <BoldText title={'Thumbnails'} size={1.6} color={AppColors.black} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.modeBtn} onPress={() => setActiveTab('About')}>
                      <BoldText title={'Exit'} size={1.6} color={AppColors.black} />
                    </TouchableOpacity>
                  </View>

                  <TouchableOpacity onPress={() => openViewer(0)}>
                    <Image source={AppImages.fullSizeImage} style={styles.heroImg} />
                  </TouchableOpacity>

                  <View style={styles.paginationRow}>
                    <TouchableOpacity>
                      <Icon name="chevron-back" size={responsiveFontSize(3)} color={AppColors.black} />
                    </TouchableOpacity>
                    <BoldText title={'1/1'} size={1.8} style={{ marginHorizontal: responsiveWidth(4) }} />
                    <TouchableOpacity>
                      <Icon name="chevron-forward" size={responsiveFontSize(3)} color={AppColors.black} />
                    </TouchableOpacity>
                  </View>
                </View>
              </ScrollView>
            </View>
          )}

        </ScrollView>
        <ImageView
          images={galleryImages.map(img => (typeof img === 'number' ? img : { uri: img }))}
          imageIndex={currentImgIndex}
          visible={viewerVisible}
          onRequestClose={() => setViewerVisible(false)}
        />

        <Modal
          visible={showAuthModal}
          transparent
          animationType="fade"
          onRequestClose={() => setShowAuthModal(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContainer}>
              <BoldText title="Your Dining Club" size={2.4} align="center" color={AppColors.black} />
              <NormalText
                title="Ready To Immediately Begin Savings $500 To $750+ Per Month At Your Favorite Restaurants & Services Businesses, Please Just Either Create A Your Dining Club Account Or Log Into Your Account"
                size={1.6}
                fontWeight="500"
                align="center"
                color={AppColors.black}
                style={styles.modalDesc}
              />
              <Button
                title="Create Your Dining Club Account"
                onPress={() => {
                  setShowAuthModal(false);
                  navigation.navigate('AuthStack', { screen: 'Signup' });
                }}
              />
              <LineBreak val={2} />
              <Button
                title="Login To Your Account"
                onPress={() => {
                  setShowAuthModal(false);
                  navigation.navigate('AuthStack', { screen: 'Login' });
                }}
              />
              <LineBreak val={2} />
              <TouchableOpacity onPress={() => setShowAuthModal(false)}>
                <BoldText title="Cancel" size={1.8} color="#FF3B30" style={styles.cancelText} />
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>
    </ScreenWrapper>


  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: responsiveHeight(2.5),
    paddingHorizontal: responsiveWidth(4),
  },
  header: {
    marginBottom: responsiveHeight(1),
  },
  scrollContent: {
    paddingBottom: responsiveHeight(5),
    paddingHorizontal: responsiveHeight(0.3)
  },
  tabsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: responsiveHeight(0.3),
    marginVertical: responsiveHeight(2),
  },
  tab: {
    paddingVertical: responsiveHeight(1),
    paddingHorizontal: responsiveWidth(4),
    borderRadius: responsiveHeight(2.5),
    borderWidth: 1,
    borderColor: '#EFEFEF',
    elevation: 5,

    backgroundColor: AppColors.white,
  },
  activeTab: {
    backgroundColor: AppColors.themeColor,
    borderColor: AppColors.themeColor,
  },
  expandBtn: {
    backgroundColor: AppColors.themeColor,
    paddingVertical: responsiveHeight(1.8),
    borderRadius: responsiveHeight(0.8),
    alignItems: 'center',
    marginTop: responsiveHeight(1),
    marginBottom: responsiveHeight(2)
  },
  descriptionSection: {
    marginTop: responsiveHeight(2),
  },
  sectionTitle: {
    marginBottom: responsiveHeight(1),
  },
  descriptionText: {
    lineHeight: responsiveHeight(2.5),
    marginBottom: responsiveHeight(3),
  },
  timingCard: {
    backgroundColor: AppColors.white,
    borderRadius: responsiveHeight(1.2),
    padding: responsiveHeight(2),
    borderWidth: 1,
    borderColor: '#EFEFEF',
    // shadowColor: '#000',
    // shadowOffset: { width: 0, height: 2 },
    // shadowOpacity: 0.1,
    // shadowRadius: 4,
    elevation: 1,
  },
  timingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: responsiveHeight(1),
    paddingHorizontal: responsiveWidth(2),
  },
  timingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: AppColors.themeColor,
    paddingVertical: responsiveHeight(1),
    paddingHorizontal: responsiveWidth(3),
    borderRadius: responsiveHeight(0.5),
    marginVertical: responsiveHeight(0.5),
  },
  redeemContainer: {
    paddingTop: responsiveHeight(1),
  },
  instructionBox: {
    backgroundColor: AppColors.themeColor,
    padding: responsiveHeight(2),
    borderRadius: responsiveHeight(0.8),
    marginBottom: responsiveHeight(3),
  },
  couponCard: {
    backgroundColor: AppColors.themeColor,
    borderRadius: responsiveHeight(1.2),
    padding: responsiveHeight(1.2),
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsiveHeight(3.5),
    position: 'relative',
  },

  couponImg: {
    // width: responsiveWidth(22),
    // height: responsiveHeight(7.5),
    borderRadius: responsiveHeight(0.8),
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
    marginTop: responsiveHeight(0.5),
    fontWeight: '500',
  },
  couponLogo: {
    width: responsiveWidth(10),
    height: responsiveWidth(10),
    position: 'absolute',
    right: responsiveHeight(1.5),
    bottom: -responsiveHeight(2.5),
    borderRadius: responsiveHeight(0.5),
    backgroundColor: AppColors.white,
    borderWidth: 1,
    borderColor: '#EFEFEF',
  },
  menuContainer: {
    paddingTop: responsiveHeight(1),
  },
  subTab: {
    backgroundColor: AppColors.themeColor,
    paddingVertical: responsiveHeight(1.2),
    borderRadius: responsiveHeight(0.8),
    flex: 0.48,
    alignItems: 'center',
  },
  activeSubTab: {
    backgroundColor: AppColors.white,
    borderWidth: 1,
    borderColor: AppColors.black,
  },
  subTabsGrid: {
    marginBottom: responsiveHeight(2),
  },
  subTabsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: responsiveHeight(1),
  },
  menuTitleBar: {
    backgroundColor: AppColors.themeColor,
    paddingVertical: responsiveHeight(1.5),
    borderRadius: responsiveHeight(0.8),
    alignItems: 'center',
    marginBottom: responsiveHeight(2),
  },
  menuItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: responsiveHeight(1),
    paddingHorizontal: responsiveWidth(2),
  },
  categoryDropdown: {
    backgroundColor: AppColors.themeColor,
    paddingVertical: responsiveHeight(1.2),
    paddingHorizontal: responsiveWidth(4),
    borderRadius: responsiveHeight(0.8),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: responsiveHeight(2),
  },
  menuCard: {
    backgroundColor: AppColors.white,
    borderRadius: responsiveHeight(1.2),
    borderWidth: 1,
    borderColor: '#EFEFEF',
    flexDirection: 'row',
    padding: responsiveHeight(1),
    marginBottom: responsiveHeight(1.5),
    elevation: 2,
  },
  menuImgContainer: {
    width: responsiveWidth(24),
    height: responsiveWidth(20),
    position: 'relative',
  },
  menuItemImg: {
    width: '100%',
    height: '100%',
    borderRadius: responsiveHeight(0.8),
  },
  viewedOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderRadius: responsiveHeight(0.8),
    justifyContent: 'center',
    alignItems: 'center',
  },
  viewedLayerImg: {
    width: '100%',
    height: '100%',
    borderRadius: responsiveHeight(0.8),
  },
  menuInfoContainer: {
    flex: 1,
    marginLeft: responsiveWidth(3),
  },
  menuInfoTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: responsiveHeight(0.5),
  },
  itemDescBtn: {
    backgroundColor: AppColors.themeColor,
    paddingVertical: responsiveHeight(1.8),
    borderRadius: responsiveHeight(0.8),
    alignItems: 'center',
    marginTop: responsiveHeight(1),
    marginBottom: responsiveHeight(3),
  },
  imageTabContainer: {
    paddingTop: responsiveHeight(1),
  },
  addImageBtn: {
    backgroundColor: AppColors.themeColor,
    paddingVertical: responsiveHeight(1.8),
    borderRadius: responsiveHeight(0.8),
    alignItems: 'center',
    marginBottom: responsiveHeight(2),
  },
  feedTitleBar: {
    backgroundColor: AppColors.themeColor,
    paddingVertical: responsiveHeight(1.5),
    borderRadius: responsiveHeight(0.8),
    alignItems: 'center',
    marginBottom: responsiveHeight(2),
  },
  imageGrid: {
    paddingBottom: responsiveHeight(2),
  },
  imageCard: {
    backgroundColor: AppColors.white,
    borderRadius: responsiveHeight(1.2),
    borderWidth: 1,
    borderColor: '#EFEFEF',
    padding: responsiveHeight(0.8),
    marginBottom: responsiveHeight(2),
    height: responsiveHeight(26),
    position: 'relative',
  },
  feedImg: {
    width: '100%',
    height: '100%',
    borderRadius: responsiveHeight(0.8),
  },
  fullSizeContainer: {
    flexGrow: 1,
    paddingTop: responsiveHeight(1),
    paddingHorizontal: responsiveHeight(0.3)
  },
  imgModeButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: responsiveHeight(2),
  },
  modeBtn: {
    backgroundColor: AppColors.themeColor,
    paddingVertical: responsiveHeight(1.2),
    borderRadius: responsiveHeight(0.8),
    flex: 1,
    alignItems: 'center',
  },
  heroImageCard: {
    backgroundColor: AppColors.white,
    borderRadius: responsiveHeight(1.5),
    borderWidth: 1,
    borderColor: '#EFEFEF',
    padding: responsiveHeight(0.8),
    height: responsiveHeight(50),
    elevation: 3,
    marginBottom: responsiveHeight(2),
    overflow: 'hidden',
  },
  heroImg: {
    width: '100%',
    // height: '100%',
    borderRadius: responsiveHeight(1),
  },
  paginationRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: responsiveHeight(2),
    paddingBottom: responsiveHeight(2),
  },
  subViewContainer: {
    flex: 1,
    paddingTop: responsiveHeight(1),
  },
  subViewHeader: {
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
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '88%',
    backgroundColor: AppColors.white,
    borderRadius: responsiveHeight(2.5),
    padding: responsiveHeight(3),
    alignItems: 'center',
    elevation: 10,
  },
  modalDesc: {
    marginVertical: responsiveHeight(2.5),
    lineHeight: responsiveHeight(2.4),
  },
  modalBtn: {
    backgroundColor: AppColors.themeColor,
    width: '100%',
    paddingVertical: responsiveHeight(1.8),
    borderRadius: responsiveHeight(0.8),
    alignItems: 'center',
    marginBottom: responsiveHeight(1.5),
  },
  cancelText: {
    marginTop: responsiveHeight(1),
    fontWeight: '700',
  },
});





export default RestaurantProfile;
