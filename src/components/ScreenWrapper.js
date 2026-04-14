import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { responsiveHeight } from '../globalFunctions/Resposive_Dimensions';
import { AppColors } from '../config/Colors';

/**
 * ScreenWrapper
 *
 * Props:
 *  scrollable            – wraps content in ScrollView when true
 *  noPadding             – removes default horizontal padding
 *  useSafeArea           – wraps with SafeAreaView (default: true)
 *  backgroundColor       – background colour override (default: white)
 *  keyboardAware         – wraps content in KeyboardAwareScrollView when true
 *  style                 – extra styles on the container
 *  contentContainerStyle – only applies when scrollable=true
 *  keyboardAwareProps    – extra props for KeyboardAwareScrollView
 *  children
 */
const ScreenWrapper = ({
  children,
  scrollable = false,
  keyboardAware = false,
  noPadding = false,
  useSafeArea = true,
  backgroundColor = AppColors.white,
  style,
  contentContainerStyle,
  keyboardAwareProps,
}) => {
  const Outer = useSafeArea ? SafeAreaView : View;
  const paddedContentStyles = {
    backgroundColor,
    padding: noPadding ? 0 : responsiveHeight(2.5),
  };

  const containerStyles = StyleSheet.flatten([
    styles.base,
    paddedContentStyles,
    style,
  ]);

  const scrollStyles = StyleSheet.flatten([
    styles.fill,
    { backgroundColor },
    style,
  ]);

  if (keyboardAware) {
    return (
      <Outer style={StyleSheet.flatten([styles.fill, { backgroundColor }])}>
        <KeyboardAwareScrollView
          bounces={false}
          contentContainerStyle={StyleSheet.flatten([
            styles.scrollContent,
            paddedContentStyles,
            contentContainerStyle,
          ])}
          enableAutomaticScroll
          enableOnAndroid
          keyboardOpeningTime={0}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          style={scrollStyles}
          {...keyboardAwareProps}
        >
          {children}
        </KeyboardAwareScrollView>
      </Outer>
    );
  }

  if (scrollable) {
    return (
      <Outer style={StyleSheet.flatten([styles.fill, { backgroundColor }])}>
        <ScrollView
          style={scrollStyles}
          contentContainerStyle={StyleSheet.flatten([
            styles.scrollContent,
            paddedContentStyles,
            contentContainerStyle,
          ])}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {children}
        </ScrollView>
      </Outer>
    );
  }

  return <Outer style={containerStyles}>{children}</Outer>;
};

const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
  base: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
});

export default ScreenWrapper;
