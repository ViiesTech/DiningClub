import React, { useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import ScreenWrapper from '../../components/ScreenWrapper';
import AuthHeader from '../../components/AuthHeader';
import Button from '../../components/Button';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from '../../globalFunctions/Resposive_Dimensions';
import { AppColors } from '../../config/Colors';

const CODE_CELL_COUNT = 10;
const codeGroups = [2, 2, 3, 3];

const options = [
  {
    id: 'restaurant',
    label: 'I Have A Restaurant Sign Up Code',
    requiresCode: true,
  },
  {
    id: 'business',
    label: 'I Have Another Business Sign Up Code',
    requiresCode: true,
  },
  {
    id: 'member',
    label: 'I Have A Your Dining Club Member Sign Up Code',
    requiresCode: true,
  },
  {
    id: 'brochure',
    label: 'I Have A Sign Up Code From The YDC Monster Brochure',
    requiresCode: true,
  },
  {
    id: 'other-source',
    label: 'I Have A Sign Up Code From Another Source',
    requiresCode: true,
  },
  {
    id: 'no-code',
    label: 'I Do Not Have A Sign Up Code',
    requiresCode: false,
  },
];

const RegistrationStep3 = ({ navigation }) => {
  const [selectedOption, setSelectedOption] = useState(options[0]);
  const [code, setCode] = useState('');
  const inputRef = useRef(null);

  const handleCodeChange = value => {
    const normalizedValue = value
      .replace(/[^a-zA-Z0-9]/g, '')
      .toUpperCase()
      .slice(0, CODE_CELL_COUNT);

    setCode(normalizedValue);
  };

  const renderCodeGroups = () => {
    let cellIndex = 0;

    return codeGroups.map((groupSize, groupIndex) => {
      const cells = [];

      for (
        let groupCellIndex = 0;
        groupCellIndex < groupSize;
        groupCellIndex += 1
      ) {
        const symbol = code[cellIndex] || '';
        const isFocused =
          cellIndex === code.length && code.length < CODE_CELL_COUNT;

        cells.push(
          <View
            key={`cell-${cellIndex}`}
            style={[styles.codeCell, isFocused ? styles.codeCellFocused : null]}
          >
            <Text
              style={[
                styles.codeCellText,
                symbol ? styles.codeCellFilledText : null,
              ]}
            >
              {symbol || 'x'}
            </Text>
          </View>,
        );

        cellIndex += 1;
      }

      return (
        <View key={`group-${groupIndex}`} style={styles.codeGroup}>
          {cells}
        </View>
      );
    });
  };

  const handlePress = () => {
    if (inputRef.current) {
      inputRef.current.blur();
      setTimeout(() => {
        inputRef.current.focus();
      }, 50);
    }
  };

  return (
    <ScreenWrapper
      backgroundColor="#FFFFFF"
      keyboardAware={true}
      contentContainerStyle={{ paddingBottom: responsiveHeight(5) }}
      keyboardAwareProps={{
        enableOnAndroid: true,
        extraHeight: responsiveHeight(8),
        extraScrollHeight: responsiveHeight(8),
      }}
    >
      <View style={styles.container}>
        <View>
          <AuthHeader
            containerStyle={styles.header}
            onPressBack={() => navigation?.goBack?.()}
            showBackButton
            subtitle="Please Select Best Answer"
            subtitleAlign="left"
            subtitleStyle={styles.subtitle}
            subtitleWidth={100}
            title={'Select How You Heard About\nYour Dining Club'}
            titleContainerStyle={styles.headerTitleContainer}
            titleRowStyle={styles.headerTitleRow}
            titleStyle={styles.title}
          />

          <View style={styles.optionsList}>
            {options.map(option => {
              const isSelected = option.id === selectedOption.id;

              return (
                <View key={option.id} style={styles.optionBlock}>
                  <TouchableOpacity
                    activeOpacity={0.85}
                    onPress={() => {
                      setSelectedOption(option);
                      if (!option.requiresCode) {
                        setCode('');
                      }
                    }}
                    style={styles.optionCard}
                  >
                    <Text style={styles.optionLabel}>{option.label}</Text>
                    {isSelected ? <View style={styles.selectedDot} /> : null}
                  </TouchableOpacity>

                  {isSelected && option.requiresCode ? (
                    <TouchableOpacity
                      activeOpacity={0.95}
                      onPress={handlePress}
                      style={styles.codeFieldTouchArea}
                    >
                      <TextInput
                        ref={inputRef}
                        autoCapitalize="characters"
                        autoCorrect={false}
                        maxLength={CODE_CELL_COUNT}
                        onChangeText={handleCodeChange}
                        selectionColor="#8C96A8"
                        style={styles.hiddenInput}
                        value={code}
                      />
                      <View style={styles.codeFieldRoot}>
                        {renderCodeGroups()}
                      </View>
                    </TouchableOpacity>
                  ) : null}
                </View>
              );
            })}
          </View>
        </View>

        <View style={{ flex: 1, justifyContent: 'flex-end' }}>
          <Button
            activeOpacity={0.85}
            backgroundColor="#F5B312"
            onPress={() => navigation?.navigate?.('RegistrationStep4')}
            style={styles.primaryButton}
            textColor="#111111"
            textStyle={styles.primaryButtonText}
            title="Click Here To Go To Step 4 of 4"
          />
        </View>
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
  },

  header: {
    alignItems: 'stretch',
  },
  headerTitleRow: {
    justifyContent: 'flex-start',
    marginTop: responsiveHeight(3.9),
  },
  headerTitleContainer: {
    flex: 0,
    width: responsiveWidth(70),
  },
  title: {
    // lineHeight: responsiveHeight(4.2),
  },
  subtitle: {
    marginTop: responsiveHeight(4.1),
  },
  optionsList: {
    marginTop: responsiveHeight(1.5),
  },
  optionBlock: {
    marginBottom: responsiveHeight(1.85),
  },
  optionCard: {
    alignItems: 'center',
    backgroundColor: '#FAE9B9',
    borderColor: AppColors.themeColor,
    borderRadius: responsiveHeight(1.25),
    borderWidth: 1.5,
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: responsiveHeight(4.95),
    paddingHorizontal: responsiveWidth(3.2),
  },
  optionLabel: {
    color: '#1A1A1A',
    flex: 1,
    fontSize: responsiveFontSize(1.56),
    fontWeight: '400',
  },
  selectedDot: {
    backgroundColor: '#FDBA12',
    borderColor: '#111111',
    borderRadius: responsiveHeight(0.65),
    borderWidth: 1.8,
    height: responsiveHeight(1.3),
    width: responsiveHeight(1.3),
  },
  codeFieldRoot: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: responsiveHeight(1.35),
    paddingHorizontal: responsiveWidth(1.8),
  },
  codeFieldTouchArea: {
    marginTop: responsiveHeight(1.35),
  },
  hiddenInput: {
    height: 1,
    opacity: 0,
    position: 'absolute',
    width: 1,
  },
  codeGroup: {
    flexDirection: 'row',
    gap: responsiveWidth(1.1),
  },
  codeCell: {
    alignItems: 'center',
    borderColor: '#B9C0CC',
    borderRadius: responsiveHeight(0.42),
    borderWidth: 1,
    height: responsiveHeight(3.4),
    justifyContent: 'center',
    width: responsiveWidth(6.8),
  },
  codeCellFocused: {
    borderColor: '#8C96A8',
  },
  codeCellText: {
    color: '#C1C7D2',
    fontSize: responsiveFontSize(1.28),
    fontWeight: '400',
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  codeCellFilledText: {
    color: '#8C96A8',
  },
  primaryButton: {
    borderRadius: responsiveHeight(0.5),
    minHeight: responsiveHeight(5.25),
    paddingHorizontal: responsiveWidth(3),
    paddingVertical: 0,
  },
  primaryButtonText: {
    fontWeight: '500',
  },
});

export default RegistrationStep3;
