import React from 'react';
import {StyleSheet, View} from 'react-native';
import CommonText from '@/components/CommonText';
import useExample from '@/hooks/useExample';
import {colors, spacing} from '@/theme';
import {formatName} from '@/utils/format';

const HomeScreen: React.FC = () => {
  const {count, increment} = useExample();

  return (
    <View style={styles.container}>
      <CommonText style={styles.title}>React Native Starter</CommonText>
      <CommonText style={styles.subtitle}>
        {formatName('Bare React Native Project')}
      </CommonText>
      <View style={styles.counterContainer}>
        <CommonText style={styles.counterText}>Counter: {count}</CommonText>
        <CommonText
          style={styles.button}
          onPress={increment}
          testID="increment-button">
          Tap to Increment
        </CommonText>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.large,
    backgroundColor: colors.background,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: spacing.medium,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    marginBottom: spacing.large,
  },
  counterContainer: {
    marginTop: spacing.large,
    alignItems: 'center',
  },
  counterText: {
    fontSize: 20,
    color: colors.text,
    marginBottom: spacing.small,
  },
  button: {
    fontSize: 16,
    color: colors.primary,
    fontWeight: '600',
    paddingVertical: spacing.small,
    paddingHorizontal: spacing.medium,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 8,
    textAlign: 'center',
  },
});

export default HomeScreen;
