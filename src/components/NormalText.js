import { Text } from 'react-native';
import React from 'react';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from '../utils/helperFunctions';
import colors from '../assets/colors';

const NormalText = ({
  title,
  color,
  size,
  align,
  font,
  width,
  numberOfLines,
  mrgnTop,
  fontWeight,
  style,
  txtDecorationLine,
}) => {
  return (
    <Text
      numberOfLines={numberOfLines}
      style={[
        {
          color: color || colors.black,
          fontSize: responsiveFontSize(size || 2),
          textAlign: align,
          fontFamily: font,
          fontWeight: fontWeight,
          textDecorationLine: txtDecorationLine,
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

export default NormalText;
