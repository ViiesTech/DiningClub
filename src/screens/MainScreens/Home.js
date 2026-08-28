import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TextInput,
  FlatList,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { useSelector } from 'react-redux';
import ScreenWrapper from '../../components/ScreenWrapper';
import NormalText from '../../components/NormalText';
import BoldText from '../../components/BoldText';
import SvgIcon from '../../components/SvgIcon';
import AuthHeader from '../../components/AuthHeader';
import RestaurantCard from '../../components/RestaurantCard';
import CustomDropdown from '../../components/CustomDropdown';
import CustomInput from '../../components/CustomInput';
import { AppIcons } from '../../config/Icons';
import { AppImages } from '../../config/Images';
import { AppColors } from '../../config/Colors';
import { responsiveHeight, responsiveWidth, responsiveFontSize } from '../../utils/helperFunctions';
import Icon from 'react-native-vector-icons/Feather';

const MILES_OPTIONS = ['25 Miles', '50 Miles', '100 Miles', '200 Miles'];
const FOOD_TYPES = ['American', 'Afghani', 'Caribbean', 'Italian', 'Chinese'];
const AMBIANCE_TYPES = ['50\'s Music', '24/7 Restaurant', 'Romantic', 'Family Friendly'];
const STATES = ['New York', 'California', 'Texas', 'Florida'];
const CITIES = ['New York City', 'Los Angeles', 'Houston', 'Miami'];

const sampleData = [
  {
    id: '1',
    title: 'Rose Garden Restaurant',
    address: '#150,3B2 Near Kotak Bank, Ontario Rockland',
    tags: ['American', 'Afghani', 'Caribbean'],
    features: ["50's Music", '24/7 Restaurant'],
    distance: '1.5 Miles',
    phone: '123-456-7890',
    image: AppImages.RoseGolden,
    thumbnail: AppImages.logoSmall,
    rating: 4.5,
  },
  {
    id: '2',
    title: 'Rose Garden Restaurant',
    address: '#150,3B2 Near Kotak Bank, Ontario Rockland',
    tags: ['American', 'Afghani', 'Caribbean'],
    features: ["50's Music", '24/7 Restaurant'],
    distance: '1.5 Miles',
    phone: '123-456-7890',
    image: AppImages.RoseGolden,
    thumbnail: AppImages.logoSmall,
    rating: 4.5,
  },
];

const Home = ({ navigation }) => {
  const selectedCategory = useSelector(state => state.app.selectedCategory);
  const [showFilters, setShowFilters] = useState(false);
  const [nearBy, setNearBy] = useState(true);
  const [activeTab, setActiveTab] = useState(0);

  // Filter Form States
  const [miles, setMiles] = useState('25 Miles');
  const [foodType1, setFoodType1] = useState(null);
  const [foodType2, setFoodType2] = useState(null);
  const [ambiance, setAmbiance] = useState(null);

  const [selectedState, setSelectedState] = useState(null);
  const [selectedCity, setSelectedCity] = useState(null);
  const [zipCode, setZipCode] = useState('');

  // Dropdown Open States
  const [openMiles, setOpenMiles] = useState(false);
  const [openFood1, setOpenFood1] = useState(false);
  const [openFood2, setOpenFood2] = useState(false);
  const [openAmbiance, setOpenAmbiance] = useState(false);
  const [openState, setOpenState] = useState(false);
  const [openCity, setOpenCity] = useState(false);

  return (
    <ScreenWrapper
      noPadding
      contentContainerStyle={{ paddingTop: responsiveHeight(2.5) }}
      keyboardAware={true}
      backgroundColor="#F4F6F8"
      keyboardAwareProps={{
        extraHeight: responsiveHeight(15),
        extraScrollHeight: responsiveHeight(15),
        enableOnAndroid: true,
      }}
    >
      <View style={styles.container}>
        <AuthHeader
          title={`Search ${selectedCategory} Restaurants`}
          showBackButton={true}
          onPressBack={() => navigation.goBack()}
          containerStyle={styles.headerContainer}
        />

        <View style={styles.infoBox}>
          <NormalText
            title={
              '(Save An Avg Of $25.00-$35.00) Per Visit) Purchase 2 Drinks, 1 Select Appetizer, 1 Entree & Then Receive A 2nd Entree For FREE. Works With A Party Of 2, 4 Or 6 People. Unlimited Use'
            }
            size={1.6}
            fontWeight="500"
            color={AppColors.black}
          />
        </View>

        <View style={styles.searchRow}>
          <View style={styles.searchBox}>
            <Icon name="search" size={20} color="#A0A5BA" style={styles.searchIcon} />
            <TextInput placeholder="" style={styles.searchInput} placeholderTextColor="#AEB4BC" />
            <TouchableOpacity
              style={styles.filterBtn}
              onPress={() => setShowFilters(!showFilters)}>
              <SvgIcon icon={AppIcons.filter} width={16} height={14} />
            </TouchableOpacity>
          </View>
        </View>

        {showFilters && (
          <View style={styles.filterCard}>
            <View style={styles.filterHeader}>
              <BoldText title={'Filters'} size={2.2} color={AppColors.black} />
              <View style={styles.nearByContainer}>
                <NormalText title={'Near By'} size={1.8} color={AppColors.black} style={styles.nearByLabel} />
                <Switch
                  value={nearBy}
                  onValueChange={setNearBy}
                  trackColor={{ false: '#D1D1D1', true: AppColors.checkGreen }}
                  thumbColor={AppColors.white}
                />
              </View>
            </View>

            <View style={styles.tabsContainer}>
              <TouchableOpacity
                style={[styles.tabButton, activeTab === 0 && styles.activeTab]}
                onPress={() => setActiveTab(0)}>
                <NormalText
                  title={'By Distance And/Or Food/Ambiance Type'}
                  fontWeight="500"
                  color={activeTab === 0 ? AppColors.black : AppColors.black}
                  style={styles.tabText}
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.tabButton, activeTab === 1 && styles.activeTab]}
                onPress={() => setActiveTab(1)}>
                <NormalText
                  fontWeight="500"
                  title={'Search By State & City And/Or Zip Code'}
                  color={activeTab === 1 ? AppColors.black : AppColors.black}
                  style={styles.tabText}
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.tabButton, activeTab === 2 && styles.activeTab]}
                onPress={() => setActiveTab(2)}>
                <NormalText
                  fontWeight="500"
                  title={'Search New Restaurants Added The Last 30 Days'}
                  color={activeTab === 2 ? AppColors.black : AppColors.black}
                  style={styles.tabText}
                />
              </TouchableOpacity>
            </View>

            <View style={styles.formContainer}>
              {activeTab === 0 && (
                <>
                  <CustomDropdown
                    value={miles}
                    setValue={setMiles}
                    open={openMiles}
                    setOpen={setOpenMiles}
                    items={MILES_OPTIONS}
                    variant="outlined"
                    textStyle={styles.dropdownTxtStyle}
                    selectedItemLabelStyle={styles.dropDownValues}
                    listItemLabelStyle={styles.dropdownTxtStyle}
                    pickerStyle={styles.dropdownPicker}
                    style={styles.dropdownWrapper}
                    zIndex={4000}
                    zIndexInverse={1000}
                  />
                  <CustomDropdown
                    value={foodType1}
                    setValue={setFoodType1}
                    open={openFood1}
                    textStyle={styles.dropdownTxtStyle}
                    setOpen={setOpenFood1}
                    items={FOOD_TYPES}
                    placeholder="Select Food Type 1"
                    variant="outlined"
                    selectedItemLabelStyle={styles.dropDownValues}
                    listItemLabelStyle={styles.dropdownTxtStyle}
                    pickerStyle={styles.dropdownPicker}
                    style={styles.dropdownWrapper}
                    zIndex={3000}
                    zIndexInverse={1000}
                  />
                  <CustomDropdown
                    value={foodType2}
                    setValue={setFoodType2}
                    open={openFood2}
                    setOpen={setOpenFood2}
                    items={FOOD_TYPES}
                    placeholder="Select Food Type 2"
                    variant="outlined"
                    selectedItemLabelStyle={styles.dropDownValues}
                    listItemLabelStyle={styles.dropdownTxtStyle}
                    textStyle={styles.dropdownTxtStyle}
                    pickerStyle={styles.dropdownPicker}
                    style={styles.dropdownWrapper}
                    zIndex={2000}
                    zIndexInverse={2000}
                  />
                  <CustomDropdown
                    value={ambiance}
                    setValue={setAmbiance}
                    open={openAmbiance}
                    setOpen={setOpenAmbiance}
                    items={AMBIANCE_TYPES}
                    placeholder="Select Rest/Ambiance Type (Optional)"
                    variant="outlined"
                    selectedItemLabelStyle={styles.dropDownValues}
                    listItemLabelStyle={styles.dropdownTxtStyle}
                    textStyle={styles.dropdownTxtStyle}
                    pickerStyle={styles.dropdownPicker}
                    style={styles.dropdownWrapper}
                    zIndex={1000}
                    zIndexInverse={3000}
                  />
                </>
              )}
              {activeTab === 1 && (
                <>
                  <CustomDropdown
                    value={selectedState}
                    setValue={setSelectedState}
                    open={openState}
                    setOpen={setOpenState}
                    items={STATES}
                    placeholder="Select State (Required)"
                    variant="outlined"
                    textStyle={styles.dropdownTxtStyle}
                    selectedItemLabelStyle={styles.dropDownValues}
                    listItemLabelStyle={styles.dropdownTxtStyle}
                    pickerStyle={styles.dropdownPicker}
                    style={styles.dropdownWrapper}
                    zIndex={3000}
                  />
                  <CustomDropdown
                    value={selectedCity}
                    setValue={setSelectedCity}
                    open={openCity}
                    setOpen={setOpenCity}
                    items={CITIES}
                    textStyle={styles.dropdownTxtStyle}
                    placeholder="Select City (Required)"
                    variant="outlined"
                    selectedItemLabelStyle={styles.dropDownValues}
                    listItemLabelStyle={styles.dropdownTxtStyle}
                    pickerStyle={styles.dropdownPicker}
                    style={styles.dropdownWrapper}
                    zIndex={2000}
                  />
                  <CustomInput
                    value={zipCode}
                    onChangeText={setZipCode}
                    placeholder="Enter ZIP Code (Optional)"
                    variant="outlined"
                    inputStyle={styles.inputStyle}

                    inputContainerStyle={styles.dropdownPicker}
                    style={styles.dropdownWrapper}
                    placeholderTextColor={AppColors.appGray}
                  />
                </>
              )}
              {activeTab === 2 && (
                <View style={styles.placeholderTab}>
                  <NormalText m title={'Showing new restaurants from last 30 days.'} size={1.6} color={AppColors.gray} />
                </View>
              )}
            </View>
          </View>
        )}

        <View style={styles.summaryContainer}>
          <View style={styles.labelRow}>
            <NormalText title={`${sampleData.length} Restaurants Within `} size={1.8} color={AppColors.black} />
            <BoldText title={miles} size={1.6} color={AppColors.black} />
          </View>

          {(selectedState || selectedCity || zipCode) && (
            <NormalText
              title={`( ${[selectedState, selectedCity, zipCode].filter(Boolean).join(', ')} )`}
              size={1.6}
              color={AppColors.black}
              style={styles.summaryText}
            />
          )}

          {(foodType1 || foodType2 || ambiance) && (
            <View style={[styles.labelRow, { marginTop: responsiveHeight(0.5) }]}>
              {(foodType1 || foodType2) && (
                <NormalText
                  title={`Food Type: ${[foodType1, foodType2].filter(Boolean).join(', ')}`}
                  size={1.6}
                  color={AppColors.black}
                  style={{ marginRight: responsiveWidth(8) }}
                />
              )}
              {ambiance && (
                <NormalText
                  title={`Ambiance: ${ambiance}`}
                  size={1.6}
                  color={AppColors.black}
                />
              )}
            </View>
          )}
        </View>

        <FlatList
          data={sampleData}
          keyExtractor={i => i.id}
          renderItem={({ item }) => (
            <RestaurantCard
              item={item}
              onPress={() => navigation.navigate('RestaurantProfile', { item })}
            />
          )}
          ItemSeparatorComponent={() => (
            <View style={{ height: responsiveHeight(2) }} />
          )}
          contentContainerStyle={{ paddingBottom: responsiveHeight(6), marginHorizontal: responsiveHeight(0.5) }}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: responsiveHeight(2) },
  headerContainer: {
    marginBottom: responsiveHeight(1),
  },
  dropDownValues: {
    fontSize: responsiveFontSize(1.6)
  },
  dropdownTxtStyle: {
    fontSize: responsiveFontSize(1.6)
  },
  infoBox: {
    backgroundColor: AppColors.white,
    padding: responsiveHeight(1.5),
    borderRadius: responsiveHeight(0.5),
    marginBottom: responsiveHeight(2),
    borderWidth: 1,
    borderColor: AppColors.themeColor,
  },
  inputStyle: {
    fontSize: responsiveFontSize(1.6)
  },
  searchRow: {
    marginBottom: responsiveHeight(2),
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: AppColors.white,
    paddingHorizontal: responsiveWidth(2),
    paddingVertical: responsiveHeight(0.8),
    borderRadius: responsiveHeight(0.5),
  },
  searchIcon: {
    marginLeft: responsiveWidth(2),
    marginRight: responsiveWidth(2),
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: AppColors.black,
    paddingVertical: responsiveHeight(1),
  },
  filterBtn: {
    width: responsiveHeight(4.5),
    height: responsiveHeight(4.5),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: AppColors.themeColor,
    borderRadius: responsiveHeight(1),
  },
  filterCard: {
    backgroundColor: AppColors.white,
    borderRadius: responsiveHeight(1.2),
    padding: responsiveHeight(2.5),
    marginBottom: responsiveHeight(2),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    zIndex: 5000, // Ensure filter card is above lower content
  },
  filterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: responsiveHeight(2.5),
  },
  nearByContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  nearByLabel: {
    marginRight: responsiveWidth(2),
    fontWeight: '600',
  },
  tabsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: responsiveWidth(2),
    // marginBottom: responsiveHeight(2),
    zIndex: 1, // Keep below dropdowns in formContainer
  },
  tabButton: {
    paddingHorizontal: responsiveWidth(3.5),
    paddingVertical: responsiveHeight(1.2),
    borderRadius: responsiveHeight(0.6),
    backgroundColor: AppColors.white,
    minWidth: responsiveWidth(40),
    marginBottom: responsiveHeight(1),
    elevation: 5
  },
  activeTab: {
    backgroundColor: AppColors.themeColor,
    borderColor: AppColors.themeColor,
  },
  tabText: {
    textAlign: 'center',
    fontSize: responsiveFontSize(1.5),
  },
  formContainer: {
    marginTop: responsiveHeight(2),
    zIndex: 1000, // Higher than tabs but local to filterCard
  },
  dropdownWrapper: {
    marginBottom: responsiveHeight(1.8),
  },
  dropdownPicker: {
    borderRadius: responsiveHeight(1.2),
    borderColor: '#EFEFEF',
    height: responsiveHeight(5),
    borderWidth: 1.5,
  },

  placeholderTab: {
    // paddingVertical: responsiveHeight(3),
    alignItems: 'center',
    bottom: responsiveHeight(1.3)
  },
  summaryContainer: {
    marginBottom: responsiveHeight(2),
  },
  summaryText: {
    marginTop: responsiveHeight(0.3),
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});




export default Home;
