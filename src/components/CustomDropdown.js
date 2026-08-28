import React from 'react';
import { View, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import DropDownPicker from 'react-native-dropdown-picker';
import NormalText from './NormalText';
import { AppColors } from '../config/Colors';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from '../globalFunctions/Resposive_Dimensions';

/**
 * CustomDropdown — underline-style dropdown, same visual language as CustomInput.
 *
 * Props:
 *  label       – small gray label above
 *  open/value/items/setOpen/setValue/setItems – react-native-dropdown-picker controlled props
 *  options     – legacy array of options; strings or { label, value }
 *  onSelect    – legacy callback receiving selected option object
 *  placeholder – shown when value is empty
 *  style       – wrapper ViewStyle override
 */
const CustomDropdown = ({
  label,
  open,
  value,
  items,
  setOpen,
  setValue,
  setItems,
  options = [],
  onSelect,
  placeholder = 'Select...',
  style,
  variant = 'underline',
  labelColor,
  labelSize,
  labelStyle,
  pickerStyle,
  dropDownContainerStyle,
  textStyle,
  placeholderStyle,
  listItemContainerStyle,
  listItemLabelStyle,
  selectedItemContainerStyle,
  selectedItemLabelStyle,
  itemSeparator = true,
  itemSeparatorStyle,
  zIndex = 1000,
  zIndexInverse = 1000,
  dropDownDirection = 'BOTTOM',
  listMode = 'SCROLLVIEW',
  showTickIcon = false,
  ...rest
}) => {
  const isOutlined = variant === 'outlined';
  const pickerItems = (items || options).map(item => {
    if (typeof item === 'string') {
      return { label: item, value: item };
    }

    return item;
  });

  const handleSetValue = callback => {
    const nextValue = typeof callback === 'function' ? callback(value) : callback;

    if (setValue) {
      setValue(callback);
    }

    if (onSelect) {
      const selectedOption = pickerItems.find(item => item.value === nextValue);
      if (selectedOption) {
        onSelect(selectedOption);
      }
    }
  };

  return (
    <View style={[styles.wrapper, { zIndex }, style]}>
      {label ? (
        <NormalText
          title={label}
          color={labelColor || AppColors.gray}
          size={labelSize || 1.55}
          style={labelStyle}
        />
      ) : null}
      <DropDownPicker
        ArrowDownIconComponent={({ style: iconStyle }) => (
          <Icon name="chevron-down" size={responsiveFontSize(1.7)} color={AppColors.gray} style={iconStyle} />
        )}
        ArrowUpIconComponent={({ style: iconStyle }) => (
          <Icon name="chevron-up" size={responsiveFontSize(1.7)} color={AppColors.gray} style={iconStyle} />
        )}
        open={open}
        value={value}
        items={pickerItems}
        setOpen={setOpen}
        setValue={handleSetValue}
        setItems={setItems}
        placeholder={placeholder}
        showTickIcon={showTickIcon}
        listMode={listMode}
        dropDownDirection={dropDownDirection}
        style={[styles.pickerBase, isOutlined ? styles.pickerOutlined : styles.pickerUnderline, pickerStyle]}
        dropDownContainerStyle={[
          styles.dropdownBase,
          isOutlined ? styles.dropdownOutlined : styles.dropdownUnderline,
          dropDownContainerStyle,
        ]}
        textStyle={[styles.pickerText, textStyle]}
        placeholderStyle={[styles.pickerPlaceholder, placeholderStyle]}
        listItemContainerStyle={[styles.listItemContainer, listItemContainerStyle]}
        listItemLabelStyle={[styles.listItemLabel, listItemLabelStyle]}
        selectedItemContainerStyle={[styles.selectedItemContainer, selectedItemContainerStyle]}
        selectedItemLabelStyle={[styles.selectedItemLabel, selectedItemLabelStyle]}
        itemSeparator={itemSeparator}
        itemSeparatorStyle={[styles.itemSeparator, itemSeparatorStyle]}
        zIndex={zIndex}
        zIndexInverse={zIndexInverse}
        {...rest}
      />
      {!isOutlined ? <View style={styles.line} /> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: responsiveHeight(2.5),
  },
  pickerBase: {
    borderWidth: 0,
    minHeight: responsiveHeight(4.8),
    paddingHorizontal: 0,
  },
  pickerUnderline: {
    paddingVertical: responsiveHeight(0.8),
  },
  pickerOutlined: {
    backgroundColor: AppColors.white,
    borderWidth: 1,
    borderColor: '#D8D8D8',
    borderRadius: responsiveHeight(0.35),
    minHeight: responsiveHeight(5.35),
    paddingHorizontal: responsiveWidth(3.2),
  },
  pickerText: {
    color: AppColors.black,
    fontSize: responsiveFontSize(1.6),
  },
  pickerPlaceholder: {
    color: AppColors.gray,
    fontSize: responsiveFontSize(1.6),
  },
  line: {
    height: 1,
    backgroundColor: AppColors.inputLine,
  },
  dropdownBase: {
    borderColor: '#D8D8D8',
    backgroundColor: AppColors.white,
  },
  dropdownUnderline: {
    borderWidth: 0,
  },
  dropdownOutlined: {
    borderWidth: 1,
    borderTopWidth: 1,
    borderBottomLeftRadius: responsiveHeight(0.35),
    borderBottomRightRadius: responsiveHeight(0.35),
    marginTop: -1,
  },
  listItemContainer: {
    minHeight: responsiveHeight(4.2),
    paddingHorizontal: responsiveWidth(3.2),
  },
  listItemLabel: {
    color: '#B9B9B9',
    fontSize: responsiveFontSize(1.6),
    marginLeft: 0,
  },
  itemSeparator: {
    backgroundColor: '#E6E6E6',
    height: 1,
    width: '100%',
  },
  selectedItemContainer: {
    backgroundColor: AppColors.white,
  },
  selectedItemLabel: {
    color: AppColors.black,
  },
});

export default CustomDropdown;
