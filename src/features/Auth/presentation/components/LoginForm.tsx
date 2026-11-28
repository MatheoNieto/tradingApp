import { Box, Button, FormInput, Text } from '@shared/ui';
import type { LoginValues } from '@features/Auth/presentation/schemas/loginSchema';

type LoginFormProps = {
  onSubmit: () => void;
};

export const LoginForm = ({ onSubmit }: LoginFormProps) => (
  <Box
    flex={1}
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
      onSubmitEditing={onSubmit}
    />
    <Button onPress={onSubmit}>Log in</Button>
  </Box>
);
