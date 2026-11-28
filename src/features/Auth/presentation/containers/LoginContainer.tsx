import { Form } from '@shared/ui';
import { LoginForm } from '@features/Auth/presentation/components/LoginForm';
import { loginSchema } from '@features/Auth/presentation/schemas/loginSchema';
import { useNavigation } from '@react-navigation/native';

export const LoginContainer = () => {
  const navigation = useNavigation();

  return (
    <Form
      schema={loginSchema}
      defaultValues={{ email: '', password: '' }}
      onSubmit={() => undefined}
    >
      {({ submit }) => (
        <LoginForm
          onSubmit={submit}
          onRegister={() => navigation.navigate('Register')}
        />
      )}
    </Form>
  );
};
