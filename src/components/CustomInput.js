import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import NormalText from './NormalText';
import { AppColors } from '../config/Colors';
import {
  responsiveHeight,
  responsiveFontSize,
  responsiveWidth,
} from '../globalFunctions/Resposive_Dimensions';

/**
 * CustomInput — underline-style input used across all screens.
 *
 * Props:
 *  label           – small gray label above the field
 *  value / onChangeText / placeholder – standard TextInput props
 *  secureTextEntry – adds eye/eye-off toggle automatically
 *  keyboardType    – default: 'default'
 *  autoCapitalize  – default: 'sentences'
 *  multiline       – default: false
 *  editable        – default: true
 *  rightElement    – optional JSX to render on the right (ignored when secureTextEntry=true)
 *  style           – wrapper ViewStyle override
 */
const CustomInput = ({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry = false,
  keyboardType = 'default',
  rightElement,
  editable = true,
  style,
  autoCapitalize = 'sentences',
  multiline = false,
  variant = 'underline',
  labelColor,
  labelSize = 1.8,
  labelStyle,
  inputContainerStyle,
  inputStyle,
  lineStyle,
  placeholderTextColor,
  iconColor,
}) => {
  const [secure, setSecure] = useState(secureTextEntry);
  const isOutlined = variant === 'outlined';

  return (
    <View style={[styles.wrapper, style]}>
      {label ? (
        <NormalText
          title={label}
          color={labelColor || AppColors.gray}
          size={labelSize}
          style={labelStyle}
        />
      ) : null}
      <View
        style={[
          styles.row,
          isOutlined ? styles.rowOutlined : null,
          inputContainerStyle,
        ]}
      >
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={placeholderTextColor || AppColors.gray}
          secureTextEntry={secure}
          keyboardType={keyboardType}
          editable={editable}
          autoCapitalize={autoCapitalize}
          multiline={multiline}
          style={[
            styles.input,
            isOutlined ? styles.inputOutlined : null,
            inputStyle,
          ]}
        />
        {secureTextEntry ? (
          <TouchableOpacity
            onPress={() => setSecure(s => !s)}
            activeOpacity={0.7}
            style={styles.iconBtn}
          >
            <Icon
              name={secure ? 'eye-off' : 'eye'}
              size={responsiveFontSize(2.2)}
              color={iconColor || AppColors.gray}
            />
          </TouchableOpacity>
        ) : (
          rightElement || null
        )}
      </View>
      {!isOutlined ? <View style={[styles.line, lineStyle]} /> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: responsiveHeight(2.5),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: responsiveHeight(0.8),
  },
  rowOutlined: {
    backgroundColor: AppColors.white,
    borderWidth: 1,
    borderColor: '#CED4D6',
    borderRadius: responsiveHeight(0.5),
    minHeight: responsiveHeight(5.35),
    paddingHorizontal: responsiveWidth(3.2),
    paddingVertical: 0,
  },
  input: {
    flex: 1,
    color: AppColors.black,
    fontSize: responsiveFontSize(1.9),
    padding: 0,
    margin: 0,
  },
  inputOutlined: {
    fontSize: responsiveFontSize(1.8),
  },
  iconBtn: {
    paddingLeft: responsiveHeight(1),
  },
  line: {
    height: 1,
    backgroundColor: AppColors.inputLine,
  },
});

export default CustomInput;
