import React, { forwardRef, useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
} from 'react-native';
import { Colors, FontSize, FontWeight } from '../theme';

interface AppTextInputProps extends TextInputProps {
  label: string;
  error?: string;
  secureToggle?: boolean;
}

export const AppTextInput = forwardRef<TextInput, AppTextInputProps>(
  ({ label, error, secureToggle = false, secureTextEntry, style, ...rest }, ref) => {
    const [isSecure, setIsSecure] = useState(secureTextEntry ?? false);
    const [isFocused, setIsFocused] = useState(false);

    return (
      <View style={styles.container}>
        <Text style={styles.label}>{label}</Text>
        <View
          style={[
            styles.inputWrapper,
            isFocused && styles.inputWrapperFocused,
            !!error && styles.inputWrapperError,
          ]}
        >
          <TextInput
            ref={ref}
            style={[styles.input, style]}
            placeholderTextColor={Colors.textMuted}
            secureTextEntry={isSecure}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            {...rest}
          />
          {secureToggle && (
            <TouchableOpacity
              onPress={() => setIsSecure(prev => !prev)}
              style={styles.toggleBtn}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Text style={styles.toggleText}>{isSecure ? 'Show' : 'Hide'}</Text>
            </TouchableOpacity>
          )}
        </View>
        {!!error && <Text style={styles.errorText}>{error}</Text>}
      </View>
    );
  },
);

AppTextInput.displayName = 'AppTextInput';

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.medium,
    color: Colors.textSecondary,
    marginBottom: 8,
    letterSpacing: 0.3,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.inputBackground,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: Colors.border,
    paddingHorizontal: 14,
  },
  inputWrapperFocused: {
    borderColor: Colors.primaryLight,
    backgroundColor: Colors.surface,
  },
  inputWrapperError: {
    borderColor: Colors.error,
  },
  input: {
    flex: 1,
    height: 50,
    fontSize: FontSize.md,
    color: Colors.text,
    paddingVertical: 0,
  },
  toggleBtn: {
    paddingLeft: 10,
  },
  toggleText: {
    fontSize: FontSize.sm,
    color: Colors.primaryLight,
    fontWeight: FontWeight.medium,
  },
  errorText: {
    fontSize: FontSize.xs,
    color: Colors.errorLight,
    marginTop: 5,
    marginLeft: 2,
  },
});
