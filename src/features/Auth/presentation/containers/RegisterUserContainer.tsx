import { Form } from '@shared/ui';
import { RegisterUserForm } from '../components/RegisterUserForm';
import { registerUserSchema } from '../schemas/registerSchema';

export const RegisterUserContainer = () => (
  <Form
    schema={registerUserSchema}
    defaultValues={{ name: '', email: '', password: '' }}
    onSubmit={() => undefined}
  >
    {({ submit }) => <RegisterUserForm onSubmit={submit} />}
  </Form>
);
