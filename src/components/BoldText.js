import { Text } from 'react-native';
import React from 'react';
import colors from '../assets/colors';
import fonts from '../assets/fonts';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from '../utils/helperFunctions';

const BoldText = ({
  color,
  size,
  font,
  align,
  title,
  mrgnTop,
  numberOfLines,
  width,
  fontWeight,
  style,
}) => {
  return (
    <Text
      numberOfLines={numberOfLines}
      style={[
        {
          color: color || colors.black,
          fontWeight: fontWeight || '600',
          fontFamily: font || fonts.Bold,
          fontSize: responsiveFontSize(size || 4),
          textAlign: align,
        },
        width !== undefined ? { width: responsiveWidth(width) } : null,
        mrgnTop !== undefined ? { marginTop: responsiveHeight(mrgnTop) } : null,
        style,
      ]}
    >
      {title}
    </Text>
  );
};

export default BoldText;
