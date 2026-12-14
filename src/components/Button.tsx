import { Pressable, StyleSheet, Text } from 'react-native';
import type { PressableProps, StyleProp, ViewStyle } from 'react-native';

export type ButtonVariant = 'primary' | 'secondary' | 'outline';

export interface ButtonProps extends Omit<PressableProps, 'children' | 'style'> {
  title: string;
  variant?: ButtonVariant;
  style?: StyleProp<ViewStyle>;
}

const containerStyles = StyleSheet.create({
  primary: { backgroundColor: '#3A5CDB' },
  secondary: { backgroundColor: '#E7EEFF' },
  outline: { backgroundColor: 'transparent', borderWidth: 1, borderColor: '#3A5CDB' },
});

const titleStyles = StyleSheet.create({
  primary: { color: '#FFFFFF' },
  secondary: { color: '#3A5CDB' },
  outline: { color: '#3A5CDB' },
});

export function Button({ title, variant = 'primary', disabled, style, ...rest }: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      style={({ pressed }) => [
        styles.container,
        containerStyles[variant],
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
      {...rest}>
      <Text style={[styles.title, titleStyles[variant]]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 46,
    borderRadius: 14,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.82,
  },
  disabled: {
    opacity: 0.45,
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
  },
});
