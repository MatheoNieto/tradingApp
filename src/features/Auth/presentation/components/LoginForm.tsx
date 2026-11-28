import { Box, Button, FormInput, Text } from '@shared/ui';
import { KeyboardController } from 'react-native-keyboard-controller';
import type { LoginValues } from '@features/Auth/presentation/schemas/loginSchema';

type LoginFormProps = {
  onSubmit: () => void;
  onRegister: () => void;
};

export const LoginForm = ({ onSubmit, onRegister }: LoginFormProps) => (
  <Box
    flexGrow={1}
    backgroundColor="background"
    padding="lg"
    justifyContent="center"
    gap="md"
  >
    <Text variant="heading">Log in</Text>
    <FormInput<LoginValues>
      name="email"
      label="Email"
      placeholder="you@example.com"
      keyboardType="email-address"
      autoCapitalize="none"
      autoCorrect={false}
      autoComplete="email"
      returnKeyType="next"
      submitBehavior="submit"
      onSubmitEditing={() => KeyboardController.setFocusTo('next')}
    />
    <FormInput<LoginValues>
      name="password"
      label="Password"
      placeholder="Enter your password"
      secureTextEntry
      autoCapitalize="none"
      autoCorrect={false}
      autoComplete="current-password"
      returnKeyType="done"
      onSubmitEditing={() => KeyboardController.dismiss()}
    />
    <Button onPress={onSubmit}>Log in</Button>
    <Button variant="outline" onPress={onRegister}>
      Create account
    </Button>
  </Box>
);
