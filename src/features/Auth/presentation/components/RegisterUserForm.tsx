import { Box, Button, FormInput, Text } from '@shared/ui';
import { KeyboardController } from 'react-native-keyboard-controller';
import { RegisterUserValues } from '../schemas/registerSchema';

type RegisterUserFormProps = {
  onSubmit: () => void;
};

export const RegisterUserForm = ({ onSubmit }: RegisterUserFormProps) => (
  <Box
    flexGrow={1}
    backgroundColor="background"
    padding="lg"
    justifyContent="center"
    gap="md"
  >
    <Text variant="heading">Register user</Text>
    <FormInput<RegisterUserValues>
      name="name"
      label="Name"
      autoCorrect={false}
      returnKeyType="next"
      submitBehavior="submit"
      onSubmitEditing={() => KeyboardController.setFocusTo('next')}
    />

    <FormInput<RegisterUserValues>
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

    <FormInput<RegisterUserValues>
      name="password"
      label="Password"
      placeholder="Enter your password"
      secureTextEntry
      autoCapitalize="none"
      autoCorrect={false}
      autoComplete="new-password"
      returnKeyType="done"
      onSubmitEditing={() => KeyboardController.dismiss()}
    />

    <Button onPress={onSubmit}>Register user</Button>
  </Box>
);
