import React, { useMemo, useState } from 'react';
import { Platform, StyleSheet, TouchableOpacity, View } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import ScreenWrapper from '../../components/ScreenWrapper';
import AuthHeader from '../../components/AuthHeader';
import CustomInput from '../../components/CustomInput';
import CustomDropdown from '../../components/CustomDropdown';
import Button from '../../components/Button';
import NormalText from '../../components/NormalText';
import { AppColors } from '../../config/Colors';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from '../../globalFunctions/Resposive_Dimensions';
import LineBreak from '../../components/LineBreak';

const initialStateItems = [
  { label: 'Alabama', value: 'Alabama' },
  { label: 'California', value: 'California' },
  { label: 'Delaware', value: 'Delaware' },
];

const initialCityItems = [
  { label: 'Montgomery', value: 'Montgomery' },
  { label: 'Huntsville', value: 'Huntsville' },
  { label: 'Tuscaloosa', value: 'Tuscaloosa' },
];

const initialSexItems = [
  { label: 'Male', value: 'Male' },
  { label: 'Female', value: 'Female' },
  { label: 'Other', value: 'Other' },
];

const fieldLabelStyle = {
  color: '#181818',
  fontWeight: '500',
  fontSize: responsiveFontSize(1.8),
  marginBottom: responsiveHeight(0.65),
};

const outlinedInputContainerStyle = {
  minHeight: responsiveHeight(5.35),
};

const outlinedInputStyle = {
  color: AppColors.black,
};

const outlinedDropdownStyle = {
  minHeight: responsiveHeight(5.35),
};

const outlinedDropdownTextStyle = {
  color: AppColors.black,
  fontSize: responsiveFontSize(1.9),
};

const outlinedDropdownPlaceholderStyle = {
  color: AppColors.gray,
};

const dropdownItemTextStyle = {
  color: AppColors.gray,
  fontSize: responsiveFontSize(1.8),
};

const Signup = ({ navigation }) => {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    state: null,
    city: null,
    sex: null,
    password: '',
    confirmPassword: '',
    birthdate: new Date(1996, 5, 15),
  });
  const [stateItems, setStateItems] = useState(initialStateItems);
  const [cityItems, setCityItems] = useState(initialCityItems);
  const [sexItems, setSexItems] = useState(initialSexItems);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const birthdateParts = useMemo(() => {
    const month = `${form.birthdate.getMonth() + 1}`.padStart(2, '0');
    const day = `${form.birthdate.getDate()}`.padStart(2, '0');
    const year = `${form.birthdate.getFullYear()}`;

    return { month, day, year };
  }, [form.birthdate]);

  const updateField = (key, value) => {
    setForm(current => ({ ...current, [key]: value }));
  };

  const setPickerOpen = key => callback => {
    setOpenDropdown(current => {
      const currentOpen = current === key;
      const nextOpen =
        typeof callback === 'function' ? callback(currentOpen) : callback;
      return nextOpen ? key : null;
    });
  };

  const setPickerValue = key => callback => {
    setForm(current => ({
      ...current,
      [key]: typeof callback === 'function' ? callback(current[key]) : callback,
    }));
  };

  const handleDateChange = (_event, selectedDate) => {
    if (Platform.OS === 'android') {
      setShowDatePicker(false);
    }

    if (selectedDate) {
      updateField('birthdate', selectedDate);
    }
  };

  return (
    <ScreenWrapper backgroundColor={AppColors.white}>
      <KeyboardAwareScrollView
        bounces={false}
        contentContainerStyle={styles.contentContainer}
        enableAutomaticScroll
        enableOnAndroid
        extraHeight={responsiveHeight(8)}
        extraScrollHeight={responsiveHeight(10)}
        keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'}
        keyboardOpeningTime={0}
        keyboardShouldPersistTaps="handled"
        resetScrollToCoords={{ x: 0, y: 0 }}
        showsVerticalScrollIndicator={false}
        style={styles.keyboardAwareScroll}
      >
        <AuthHeader
          subtitle="Please Tell Us About You - Step 1 of 4"
          title="Sign Up"
        />
        <LineBreak val={3} />
        <View>
          <CustomInput
            autoCapitalize="words"
            inputContainerStyle={outlinedInputContainerStyle}
            inputStyle={outlinedInputStyle}
            keyboardType="default"
            label="First Name"
            labelColor="#181818"
            labelStyle={fieldLabelStyle}
            onChangeText={value => updateField('firstName', value)}
            placeholder="First name"
            placeholderTextColor="#CED4D6"
            style={styles.fieldGroup}
            value={form.firstName}
            variant="outlined"
          />

          <CustomInput
            autoCapitalize="words"
            inputContainerStyle={outlinedInputContainerStyle}
            inputStyle={outlinedInputStyle}
            keyboardType="default"
            label="Last Name"
            labelColor="#181818"
            labelStyle={fieldLabelStyle}
            onChangeText={value => updateField('lastName', value)}
            placeholder="Last name"
            placeholderTextColor="#B9B9B9"
            style={styles.fieldGroup}
            value={form.lastName}
            variant="outlined"
          />

          <CustomInput
            autoCapitalize="none"
            inputContainerStyle={outlinedInputContainerStyle}
            inputStyle={outlinedInputStyle}
            keyboardType="email-address"
            label="Email"
            labelColor="#181818"
            labelStyle={fieldLabelStyle}
            onChangeText={value => updateField('email', value)}
            placeholder="Input email"
            placeholderTextColor="#B9B9B9"
            style={styles.fieldGroup}
            value={form.email}
            variant="outlined"
          />

          <CustomInput
            autoCapitalize="none"
            inputContainerStyle={outlinedInputContainerStyle}
            inputStyle={outlinedInputStyle}
            keyboardType="phone-pad"
            label="Cell Phone"
            labelColor="#181818"
            labelStyle={fieldLabelStyle}
            onChangeText={value => updateField('phone', value)}
            placeholder="123-456-7890"
            placeholderTextColor="#B9B9B9"
            style={styles.fieldGroup}
            value={form.phone}
            variant="outlined"
          />

          <CustomDropdown
            dropDownContainerStyle={styles.dropdownSheet}
            items={stateItems}
            label="State"
            labelColor="#181818"
            labelStyle={fieldLabelStyle}
            listItemLabelStyle={dropdownItemTextStyle}
            open={openDropdown === 'state'}
            pickerStyle={outlinedDropdownStyle}
            placeholder="Please Select as Default"
            placeholderStyle={outlinedDropdownPlaceholderStyle}
            setItems={setStateItems}
            setOpen={setPickerOpen('state')}
            setValue={setPickerValue('state')}
            showTickIcon={false}
            style={styles.stateDropdownWrap}
            textStyle={outlinedDropdownTextStyle}
            value={form.state}
            variant="outlined"
            zIndex={3000}
            zIndexInverse={1000}
          />

          <CustomDropdown
            dropDownContainerStyle={styles.dropdownSheet}
            items={cityItems}
            label="City"
            labelColor="#181818"
            labelStyle={fieldLabelStyle}
            listItemLabelStyle={dropdownItemTextStyle}
            open={openDropdown === 'city'}
            pickerStyle={outlinedDropdownStyle}
            placeholder="Please Select"
            placeholderStyle={outlinedDropdownPlaceholderStyle}
            setItems={setCityItems}
            setOpen={setPickerOpen('city')}
            setValue={setPickerValue('city')}
            showTickIcon={false}
            style={styles.cityDropdownWrap}
            textStyle={outlinedDropdownTextStyle}
            value={form.city}
            variant="outlined"
            zIndex={2000}
            zIndexInverse={2000}
          />

          <CustomDropdown
            dropDownContainerStyle={styles.dropdownSheet}
            items={sexItems}
            label="Sex"
            labelColor="#181818"
            labelStyle={fieldLabelStyle}
            listItemLabelStyle={dropdownItemTextStyle}
            open={openDropdown === 'sex'}
            pickerStyle={outlinedDropdownStyle}
            placeholder="Please Select"
            placeholderStyle={outlinedDropdownPlaceholderStyle}
            setItems={setSexItems}
            setOpen={setPickerOpen('sex')}
            setValue={setPickerValue('sex')}
            showTickIcon={false}
            style={styles.sexDropdownWrap}
            textStyle={outlinedDropdownTextStyle}
            value={form.sex}
            variant="outlined"
            zIndex={1000}
            zIndexInverse={3000}
          />

          <View style={styles.birthdateGroup}>
            <NormalText
              color="#181818"
              size={1.34}
              style={fieldLabelStyle}
              title="Birthdate"
            />
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => setShowDatePicker(true)}
              style={styles.dateRow}
            >
              <View style={styles.dateBox}>
                <NormalText
                  color="#B0B0B0"
                  size={1.8}
                  title={birthdateParts.month}
                />
              </View>
              <View style={styles.dateBox}>
                <NormalText
                  color="#B0B0B0"
                  size={1.8}
                  title={birthdateParts.day}
                />
              </View>
              <View style={styles.dateBox}>
                <NormalText
                  color="#B0B0B0"
                  size={1.8}
                  title={birthdateParts.year}
                />
              </View>
            </TouchableOpacity>
            {showDatePicker ? (
              <DateTimePicker
                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                maximumDate={new Date()}
                mode="date"
                onChange={handleDateChange}
                value={form.birthdate}
              />
            ) : null}
          </View>

          <CustomInput
            autoCapitalize="none"
            iconColor="#B9B9B9"
            inputContainerStyle={outlinedInputContainerStyle}
            inputStyle={outlinedInputStyle}
            keyboardType="default"
            label="Password"
            labelColor="#181818"
            labelStyle={fieldLabelStyle}
            onChangeText={value => updateField('password', value)}
            placeholder="Input password"
            placeholderTextColor="#B9B9B9"
            secureTextEntry
            style={styles.fieldGroup}
            value={form.password}
            variant="outlined"
          />

          <CustomInput
            autoCapitalize="none"
            iconColor="#B9B9B9"
            inputContainerStyle={outlinedInputContainerStyle}
            inputStyle={outlinedInputStyle}
            keyboardType="default"
            label="Confirm Password"
            labelColor="#181818"
            labelStyle={fieldLabelStyle}
            onChangeText={value => updateField('confirmPassword', value)}
            placeholder="Input password"
            placeholderTextColor="#B9B9B9"
            secureTextEntry
            style={styles.fieldGroup}
            value={form.confirmPassword}
            variant="outlined"
          />
          <Button
            activeOpacity={0.85}
            backgroundColor="#F5B312"
            onPress={() => navigation?.navigate?.('OtpVerfiy')}
            style={styles.primaryButton}
            textColor="#111111"
            textStyle={styles.primaryButtonText}
            title="Click Here To Go To Step 2 of 4"
          />
        </View>
      </KeyboardAwareScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  keyboardAwareScroll: {
    flex: 1,
  },
  contentContainer: {
    flexGrow: 1,
  },

  fieldGroup: {
    marginBottom: responsiveHeight(1.28),
  },
  stateDropdownWrap: {
    marginBottom: responsiveHeight(1.28),
  },
  cityDropdownWrap: {
    marginBottom: responsiveHeight(1.28),
  },
  sexDropdownWrap: {
    marginBottom: responsiveHeight(1.28),
  },
  dropdownSheet: {
    borderColor: '#CED4D6',
  },
  birthdateGroup: {
    marginBottom: responsiveHeight(1.28),
  },
  dateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: responsiveHeight(2),
  },
  dateBox: {
    alignItems: 'center',
    backgroundColor: AppColors.white,
    borderColor: '#CED4D6',
    borderRadius: responsiveHeight(0.5),
    borderWidth: 1,
    height: responsiveHeight(5),
    justifyContent: 'center',
    flex: 1,
  },

  primaryButton: {
    borderRadius: responsiveHeight(0.35),
    justifyContent: 'center',
    marginTop: responsiveHeight(1.7),
    minHeight: responsiveHeight(4.85),
    paddingHorizontal: responsiveWidth(3),
    paddingVertical: 0,
  },
  primaryButtonText: {
    fontWeight: '600',
  },
});

export default Signup;
