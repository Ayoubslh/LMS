import { forwardRef } from 'react';
import { Text, TouchableOpacity, TouchableOpacityProps, View } from 'react-native';

type ButtonProps = {
  title?: string;
  children?: React.ReactNode;
  variant?: 'primary' | 'ghost' | 'danger'
} & TouchableOpacityProps;

export const Button = forwardRef<View, ButtonProps>(({ title, children, ...touchableProps }, ref) => {
  const variant = (touchableProps as any).variant ?? 'primary'

  const variantClass = variant === 'primary' ? styles.primary : variant === 'danger' ? styles.danger : styles.ghost

  return (
    <TouchableOpacity
      ref={ref}
      {...touchableProps}
      className={`${styles.button} ${variantClass} ${touchableProps.className ?? ''}`}>
      {children ?? <Text className={styles.buttonText}>{title}</Text>}
    </TouchableOpacity>
  )
});

Button.displayName = 'Button';

const styles = {
  button: 'items-center justify-center rounded-full shadow-sm px-4 py-2',
  buttonText: 'text-white text-base font-semibold text-center',
  primary: 'bg-palette-2',
  ghost: 'bg-transparent border border-gray-200 dark:border-gray-700',
  danger: 'bg-red-500',
};
