import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useSelector } from 'react-redux';
import ScreenWrapper from '../../components/ScreenWrapper';
import BoldText from '../../components/BoldText';
import NormalText from '../../components/NormalText';
import AuthHeader from '../../components/AuthHeader';
import RestaurantCard from '../../components/RestaurantCard';
import CustomDropdown from '../../components/CustomDropdown';
import { AppColors } from '../../config/Colors';
import Icon from 'react-native-vector-icons/Ionicons';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from '../../globalFunctions/Resposive_Dimensions';

const SERVERS = ['Joe', 'Mary', 'Steve', 'Anna'];
const PARTY_SIZES = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10+'];

const RedemptionCreation = ({ navigation, route }) => {
  const selectedCategory = useSelector(state => state.app.selectedCategory);
  const { item, coupon } = route.params || {};

  const [openServer, setOpenServer] = useState(false);
  const [serverValue, setServerValue] = useState(null);

  const [openParty, setOpenParty] = useState(false);
  const [partyValue, setPartyValue] = useState(null);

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
          {item &&
            <View style={{ marginHorizontal: responsiveHeight(0.3) }}>
              <RestaurantCard item={item}
              />
            </View>
          }

          <View style={styles.formContainer}>
            <BoldText
              title="Please Choose Your Server Name From The Dropdown List & Number In Your Party."
              size={1.6}
              color="#555"
              style={styles.instructionText}
            />

            <CustomDropdown
              value={serverValue}
              setValue={setServerValue}
              open={openServer}
              setOpen={setOpenServer}
              items={SERVERS}
              placeholder="Select Server/Bartender"
              variant="outlined"
              pickerStyle={styles.dropdownBase}
              zIndex={2000}
              nestedScrollEnabled={true}
            />

            <CustomDropdown
              value={partyValue}
              setValue={setPartyValue}
              open={openParty}
              setOpen={setOpenParty}
              items={PARTY_SIZES}
              placeholder="Number In Party"
              variant="outlined"
              pickerStyle={styles.dropdownBase}
              zIndex={1000}
              nestedScrollEnabled={true}
              scrollViewProps={{ showsVerticalScrollIndicator: false }}
            />

            <BoldText
              title="I Understand I Just Need To Purchase 2 Drinks, 1 Select Appetizer, 1 Select Entree To Get A 2nd Entree For FREE"
              size={1.7}
              color={AppColors.black}
              style={styles.agreementText}
            />

            <TouchableOpacity
              style={styles.actionBtn}
              onPress={() => navigation.navigate('RequestTransaction', { item, coupon, server: serverValue, party: partyValue })}
            >
              <BoldText title="Request Transaction #" size={1.8} color={AppColors.black} />
            </TouchableOpacity>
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
  formContainer: {
    marginTop: responsiveHeight(3),
  },
  instructionText: {
    textAlign: 'center',
    marginBottom: responsiveHeight(3),
    lineHeight: responsiveHeight(2.5),
  },
  dropdownBase: {
    backgroundColor: AppColors.white,
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: responsiveHeight(0.5),
    minHeight: responsiveHeight(5.5),
  },
  agreementText: {
    textAlign: 'center',
    marginVertical: responsiveHeight(4),
    lineHeight: responsiveHeight(2.8),
  },
  actionBtn: {
    backgroundColor: AppColors.themeColor,
    paddingVertical: responsiveHeight(1.8),
    borderRadius: responsiveHeight(0.8),
    alignItems: 'center',
  },
});

export default RedemptionCreation;
