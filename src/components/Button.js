import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import BoldText from './BoldText';
import { AppColors } from '../config/Colors';
import { responsiveHeight } from '../globalFunctions/Resposive_Dimensions';

const Button = ({
  title = 'Button',
  onPress,
  backgroundColor = AppColors.themeColor,
  textColor = AppColors.navy,
  size,
  align = 'center',
  fontWeight,
  disabled = false,
  style,
  activeOpacity = 0.8,
  textStyle,
}) => (
  <TouchableOpacity
    activeOpacity={activeOpacity}
    disabled={disabled}
    onPress={onPress}
    style={[
      styles.btn,
      { backgroundColor, opacity: disabled ? 0.5 : 1 },
      style,
    ]}
  >
    <BoldText
      title={title}
      color={textColor}
      size={size || 1.8}
      align={align}
      fontWeight={fontWeight}
      style={textStyle}
    />
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  btn: {
    borderRadius: responsiveHeight(0.8),
    paddingVertical: responsiveHeight(1.8),
    alignItems: 'center',
    justifyContent: 'center',
    width:'100%',
  },
});

export default Button;
