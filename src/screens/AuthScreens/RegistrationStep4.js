import React, { useMemo, useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import ScreenWrapper from '../../components/ScreenWrapper';
import AuthHeader from '../../components/AuthHeader';
import CustomInput from '../../components/CustomInput';
import Button from '../../components/Button';
import NormalText from '../../components/NormalText';
import SvgIcon from '../../components/SvgIcon';
import { AppColors } from '../../config/Colors';
import { AppIcons } from '../../config/Icons';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from '../../globalFunctions/Resposive_Dimensions';

const cardTypes = [
  {
    id: 'visa',
    label: 'xxxx xxxx xxxx xxxx',
    icon: AppIcons.visa,
    iconWidth: 45,
    iconHeight: 30,
  },
  {
    id: 'mastercard',
    label: 'xxxx xxxx xxxx xxxx',
    icon: AppIcons.mastercard,
    iconWidth: 45,
    iconHeight: 30,
  },
  {
    id: 'amex',
    label: 'xxxx xxxx xxxx xxxx',
    icon: AppIcons.amex,
    iconWidth: 45,
    iconHeight: 30,
  },
  {
    id: 'discover',
    label: 'xxxx xxxx xxxx xxxx',
    icon: AppIcons.discover,
    iconWidth: 45,
    iconHeight: 30,
  },
];

const labelStyle = {
  color: '#181818',
  fontSize: responsiveFontSize(1.76),
  fontWeight: '500',
  marginBottom: responsiveHeight(0.58),
};

const RegistrationStep4 = ({ navigation }) => {
  const [selectedCardType, setSelectedCardType] = useState(cardTypes[2]);
  const [cardholderName, setCardholderName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cvc, setCvc] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [expiryMonth, setExpiryMonth] = useState('04');
  const [expiryYear, setExpiryYear] = useState('29');
  const [autoChargeAccepted, setAutoChargeAccepted] = useState(false);
  const [offersAccepted, setOffersAccepted] = useState(true);

  const selectedBrandIcon = useMemo(
    () => (
      <SvgIcon
        height={responsiveHeight(1.8)}
        icon={selectedCardType.icon}
        width={responsiveWidth(10)}
      />
    ),
    [selectedCardType],
  );

  const formatCardNumber = value => {
    const digitsOnly = value.replace(/[^0-9]/g, '').slice(0, 16);
    return digitsOnly.replace(/(.{4})/g, '$1 ').trim();
  };

  const handleMonthPress = () => {
    setExpiryMonth(current => {
      const monthNumber = Number(current);
      const nextMonth = monthNumber === 12 ? 1 : monthNumber + 1;
      return `${nextMonth}`.padStart(2, '0');
    });
  };

  const handleYearPress = () => {
    setExpiryYear(current => {
      const yearNumber = Number(current);
      const nextYear = yearNumber === 99 ? 0 : yearNumber + 1;
      return `${nextYear}`.padStart(2, '0');
    });
  };

  return (
    <ScreenWrapper
      backgroundColor={AppColors.white}
      keyboardAware
      scrollable
      contentContainerStyle={{ paddingBottom: responsiveHeight(6) }}
      keyboardAwareProps={{
        extraHeight: responsiveHeight(15),
        extraScrollHeight: responsiveHeight(15),
        enableOnAndroid: true,
      }}
    >
      <View>
        <AuthHeader
          containerStyle={styles.header}
          onPressBack={() => navigation?.goBack?.()}
          showBackButton
          subtitle="Please just fill in your payment information so you can immediately begin saving big money with Your Dining Club."
          subtitleAlign="left"
          subtitleStyle={styles.subtitle}
          title="Payment Information"
          titleContainerStyle={styles.titleContainer}
          titleRowStyle={styles.titleRow}
          titleStyle={styles.title}
        />

        <View style={styles.formSection}>
          <CustomInput
            autoCapitalize="words"
            inputContainerStyle={styles.outlinedInputContainer}
            inputStyle={styles.outlinedInputText}
            label="Cardholder Name"
            labelColor="#181818"
            labelStyle={labelStyle}
            onChangeText={setCardholderName}
            placeholder="Enter Name"
            placeholderTextColor="#C7CDD1"
            style={styles.fieldSpacing}
            value={cardholderName}
            variant="outlined"
          />

          <View style={styles.fieldSpacing}>
            <NormalText
              color="#181818"
              size={1.76}
              style={labelStyle}
              title="Card Type"
            />
            <View style={styles.cardTypeList}>
              <View style={styles.cardTypeHeaderRow}>
                <NormalText
                  color="#B3B3B3"
                  size={1.72}
                  style={styles.cardTypeHeaderText}
                  title="Select Card Type"
                />
              </View>
              {cardTypes.map((cardType, index) => {
                const isSelected = selectedCardType.id === cardType.id;

                return (
                  <TouchableOpacity
                    key={cardType.id}
                    activeOpacity={0.9}
                    onPress={() => setSelectedCardType(cardType)}
                    style={[
                      styles.cardTypeRow,
                      index !== cardTypes.length - 1
                        ? styles.cardTypeDivider
                        : null,
                    ]}
                  >
                    <View style={styles.cardTypeLeft}>
                      <SvgIcon
                        height={cardType.iconHeight}
                        icon={cardType.icon}
                        width={cardType.iconWidth}
                      />
                    </View>
                    <View style={styles.cardTypeContentSpacer} />
                    <View style={styles.cardTypeRight}>
                      {!isSelected ? (
                        <View style={styles.cardTypeMaskWrap}>
                          <NormalText
                            color="#A6ADB2"
                            size={1.62}
                            style={styles.cardTypeMask}
                            title={cardType.label}
                          />
                        </View>
                      ) : null}
                      {isSelected ? (
                        <View
                          style={[
                            styles.radioOuter,
                            isSelected ? styles.radioOuterActive : null,
                          ]}
                        >
                          <View style={styles.radioInner} />
                        </View>
                      ) : null}
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          <CustomInput
            autoCapitalize="none"
            inputContainerStyle={styles.outlinedInputContainer}
            inputStyle={styles.outlinedInputText}
            keyboardType="number-pad"
            label="Card Number"
            labelColor="#181818"
            labelStyle={labelStyle}
            onChangeText={value => setCardNumber(formatCardNumber(value))}
            placeholder="xxxx xxxxx xxxx"
            placeholderTextColor="#B8C0C5"
            rightElement={
              <View style={styles.cardNumberIconWrap}>{selectedBrandIcon}</View>
            }
            style={styles.fieldSpacing}
            value={cardNumber}
            variant="outlined"
          />

          <View style={styles.expirySection}>
            <View style={styles.expiryColumn}>
              <NormalText
                color="#181818"
                size={1.76}
                style={labelStyle}
                title="Exp Date"
              />
              <View style={styles.expiryRow}>
                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={handleMonthPress}
                  style={styles.expiryBox}
                >
                  <NormalText
                    color="#B3BBC0"
                    size={1.7}
                    style={styles.expiryValue}
                    title={expiryMonth}
                  />
                  <Icon
                    color="#BCC3C7"
                    name="chevron-down"
                    size={responsiveFontSize(1.9)}
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={handleYearPress}
                  style={styles.expiryBox}
                >
                  <NormalText
                    color="#B3BBC0"
                    size={1.7}
                    style={styles.expiryValue}
                    title={expiryYear}
                  />
                  <Icon
                    color="#BCC3C7"
                    name="chevron-down"
                    size={responsiveFontSize(1.9)}
                  />
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.cvcColumn}>
              <CustomInput
                autoCapitalize="none"
                inputContainerStyle={styles.outlinedInputContainer}
                inputStyle={styles.outlinedInputText}
                keyboardType="number-pad"
                label="CVC"
                labelColor="#181818"
                labelStyle={labelStyle}
                onChangeText={value =>
                  setCvc(value.replace(/[^0-9]/g, '').slice(0, 4))
                }
                placeholder="****"
                placeholderTextColor="#B8C0C5"
                style={styles.cvcField}
                value={cvc}
                variant="outlined"
              />
            </View>
          </View>

          <CustomInput
            autoCapitalize="none"
            inputContainerStyle={styles.outlinedInputContainer}
            inputStyle={styles.outlinedInputText}
            keyboardType="number-pad"
            label="ZIP Code"
            labelColor="#181818"
            labelStyle={labelStyle}
            onChangeText={value =>
              setZipCode(value.replace(/[^0-9]/g, '').slice(0, 10))
            }
            placeholder="xxxxx"
            placeholderTextColor="#B8C0C5"
            style={styles.zipField}
            value={zipCode}
            variant="outlined"
          />

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setAutoChargeAccepted(current => !current)}
            style={styles.checkboxRow}
          >
            <View
              style={[
                styles.checkbox,
                autoChargeAccepted ? styles.checkboxActive : null,
              ]}
            >
              {autoChargeAccepted ? (
                <Icon
                  color="#111111"
                  name="check"
                  size={responsiveFontSize(1.65)}
                />
              ) : null}
            </View>
            <NormalText
              color="#1F1F1F"
              size={1.54}
              style={styles.checkboxText}
              title="I Understand My Credit Card Will Be Charged $19.95 Every 30 Days - Cancel Anytime"
              width={80}
            />
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setOffersAccepted(current => !current)}
            style={styles.checkboxRow}
          >
            <View
              style={[
                styles.checkbox,
                offersAccepted ? styles.checkboxActive : null,
              ]}
            >
              {offersAccepted ? (
                <Icon
                  color="#111111"
                  name="check"
                  size={responsiveFontSize(1.65)}
                />
              ) : null}
            </View>
            <NormalText
              color="#1F1F1F"
              size={1.54}
              style={styles.checkboxText}
              title="I Would Like Special Offers Texted & Emailed To Me - Cancel Anytime"
              width={80}
            />
          </TouchableOpacity>

          <Button
            activeOpacity={0.85}
            backgroundColor="#F5B312"
            onPress={() => navigation?.navigate?.('PaymentConfirmation')}
            style={styles.primaryButton}
            textColor="#111111"
            textStyle={styles.primaryButtonText}
            title="Complete"
          />
        </View>
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  header: {
    alignItems: 'stretch',
  },
  titleRow: {
    justifyContent: 'flex-start',
    marginTop: responsiveHeight(2.1),
  },
  titleContainer: {
    flex: 0,
    width: responsiveWidth(72),
  },
  title: {
    fontSize: responsiveFontSize(2.16),
    fontWeight: '700',
  },
  subtitle: {
    color: '#2C2C2C',
    lineHeight: responsiveHeight(2.2),
    marginTop: responsiveHeight(2.2),
  },
  formSection: {
    paddingTop: responsiveHeight(1.9),
  },
  fieldSpacing: {
    marginBottom: responsiveHeight(1.35),
  },
  outlinedInputContainer: {
    borderColor: '#D7DDDF',
    borderRadius: responsiveHeight(0.45),
    minHeight: responsiveHeight(5),
    paddingHorizontal: responsiveWidth(3.2),
  },
  outlinedInputText: {
    color: '#111111',
    fontSize: responsiveFontSize(1.8),
  },
  cardTypeList: {
    backgroundColor: AppColors.white,
    borderColor: '#D7DDDF',
    borderRadius: responsiveHeight(0.45),
    borderWidth: 1,
    overflow: 'hidden',
  },
  cardTypeHeaderRow: {
    borderBottomColor: '#E4E8EA',
    borderBottomWidth: 1,
    justifyContent: 'center',
    minHeight: responsiveHeight(5.35),
    paddingHorizontal: responsiveWidth(3.2),
  },
  cardTypeHeaderText: {
    marginTop: 0,
  },
  cardTypeRow: {
    alignItems: 'center',
    flexDirection: 'row',
    minHeight: responsiveHeight(4.7),
    paddingHorizontal: responsiveWidth(3.2),
  },
  cardTypeDivider: {
    borderBottomColor: '#E4E8EA',
    borderBottomWidth: 1,
  },
  cardTypeLeft: {
    alignItems: 'flex-start',
    justifyContent: 'center',
    width: responsiveWidth(12.5),
  },
  cardTypeContentSpacer: {
    flex: 1,
  },
  cardTypeRight: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    width: responsiveWidth(46),
  },
  cardTypeMaskWrap: {
    alignItems: 'flex-end',
    flex: 1,
  },
  cardTypeMask: {
    marginRight: responsiveWidth(1.4),
    marginTop: 0,
    textAlign: 'right',
  },
  radioOuter: {
    alignItems: 'center',
    borderColor: '#111111',
    borderRadius: responsiveHeight(0.85),
    borderWidth: 1.3,
    height: responsiveHeight(1.7),
    justifyContent: 'center',
    marginLeft: responsiveWidth(2),
    width: responsiveHeight(1.7),
  },
  radioOuterActive: {
    borderColor: '#111111',
  },
  radioInner: {
    backgroundColor: '#FDBA12',
    borderRadius: responsiveHeight(0.46),
    height: responsiveHeight(0.92),
    width: responsiveHeight(0.92),
  },
  cardNumberIconWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: responsiveWidth(2.2),
  },
  expirySection: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: responsiveWidth(2.6),
    marginBottom: responsiveHeight(1.35),
  },
  expiryColumn: {
    flex: 1,
  },
  expiryRow: {
    flexDirection: 'row',
    gap: responsiveWidth(2.1),
  },
  expiryBox: {
    alignItems: 'center',
    backgroundColor: AppColors.white,
    borderColor: '#D7DDDF',
    borderRadius: responsiveHeight(0.45),
    borderWidth: 1,
    flex: 1,
    flexDirection: 'row',
    height: responsiveHeight(5),
    justifyContent: 'space-between',
    paddingHorizontal: responsiveWidth(3.2),
  },
  expiryValue: {
    marginTop: 0,
    textAlign: 'left',
  },
  cvcColumn: {
    flex: 0.95,
  },
  cvcField: {
    marginBottom: 0,
  },
  zipField: {
    marginBottom: responsiveHeight(1.95),
  },
  checkboxRow: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    marginBottom: responsiveHeight(0.95),
  },
  checkbox: {
    alignItems: 'center',
    backgroundColor: AppColors.white,
    borderColor: '#111111',
    borderRadius: responsiveHeight(0.25),
    borderWidth: 1.15,
    height: responsiveHeight(1.82),
    justifyContent: 'center',
    marginRight: responsiveWidth(2.4),
    marginTop: responsiveHeight(0.65),
    width: responsiveHeight(1.82),
  },
  checkboxActive: {
    backgroundColor: AppColors.white,
  },
  checkboxText: {
    lineHeight: responsiveHeight(2.35),
    marginTop: 0,
  },
  primaryButton: {
    borderRadius: responsiveHeight(0.38),
    justifyContent: 'center',
    marginTop: responsiveHeight(2.15),
    minHeight: responsiveHeight(5.05),
    paddingHorizontal: responsiveWidth(3),
    paddingVertical: 0,
  },
  primaryButtonText: {
    fontSize: responsiveFontSize(1.92),
    fontWeight: '600',
  },
});

export default RegistrationStep4;
