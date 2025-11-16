import React from 'react';
import {Text, TextProps, StyleSheet} from 'react-native';
import {colors} from '@/theme';

interface CommonTextProps extends TextProps {
  children: React.ReactNode;
}

const CommonText: React.FC<CommonTextProps> = ({
  children,
  style,
  ...props
}) => {
  return (
    <Text style={[styles.text, style]} {...props}>
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  text: {
    fontSize: 14,
    color: colors.text,
    fontFamily: 'System',
  },
});

export default CommonText;
