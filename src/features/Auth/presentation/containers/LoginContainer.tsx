import { Form } from '@shared/ui';
import { LoginForm } from '@features/Auth/presentation/components/LoginForm';
import { loginSchema } from '@features/Auth/presentation/schemas/loginSchema';

export const LoginContainer = () => (
  <Form
    schema={loginSchema}
    defaultValues={{ email: '', password: '' }}
    onSubmit={() => undefined}
  >
    {({ submit }) => <LoginForm onSubmit={submit} />}
  </Form>
);
