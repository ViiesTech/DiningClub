import React from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import BoldText from './BoldText';
import NormalText from './NormalText';
import { AppImages } from '../config/Images';
import {
  responsiveHeight,
  responsiveFontSize,
  responsiveWidth,
} from '../globalFunctions/Resposive_Dimensions';

const AuthHeader = ({
  title,
  subtitle,
  subtitleWidth = 86,
  showBackButton = false,
  onPressBack,
  containerStyle,
  logoStyle,
  logoSize,
  titleStyle,
  subtitleStyle,
  titleRowStyle,
  titleContainerStyle,
  subtitleAlign = 'center',
}) => {
  return (
    <View style={[styles.container, containerStyle]}>
      <Image
        source={AppImages.logoSmall}
        style={[
          styles.logo,
          logoSize ? { width: logoSize, height: logoSize } : null,
          logoStyle,
        ]}
      />
      <View style={[styles.titleRow, titleRowStyle]}>
        {showBackButton ? (
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={onPressBack}
            style={styles.backButton}
          >
            <Icon
              color="#111111"
              name="chevron-left"
              size={responsiveFontSize(2.25)}
            />
          </TouchableOpacity>
        ) : null}
        {title ? (
          <View style={[styles.titleContainer, titleContainerStyle]}>
            <BoldText
              align={showBackButton ? 'left' : 'center'}
              color="#111111"
              size={2.2}
              style={[styles.title, titleStyle]}
              title={title}
            />
          </View>
        ) : null}
      </View>
      {subtitle ? (
        <NormalText
          align={subtitleAlign}
          color="#535353"
          size={1.8}
          style={[styles.subtitle, subtitleStyle]}
          title={subtitle}
          width={subtitleWidth}
        />
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  logo: {
    alignSelf: 'center',
  },
  titleRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: responsiveHeight(1.2),
    width: '100%',
  },
  backButton: {
    alignItems: 'center',
    backgroundColor: '#FDBA12',
    borderRadius: responsiveHeight(3),
    height: responsiveHeight(5.2),
    justifyContent: 'center',
    marginRight: responsiveWidth(4),
    width: responsiveHeight(5.2),
  },
  titleContainer: {
    flex: 1,
  },
  title: {
    marginTop: 0,
  },
  subtitle: {
    marginTop: responsiveHeight(0.45),
  },
});

export default AuthHeader;
