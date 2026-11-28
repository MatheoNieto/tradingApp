import type { ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import {
  KeyboardAwareScrollView,
  KeyboardToolbar,
} from 'react-native-keyboard-controller';
import { Box } from '@shared/ui/components/Box';
import {
  FormProvider,
  get,
  set,
  useForm,
  type DefaultValues,
  type FieldErrors,
  type FieldValues,
  type Resolver,
  type SubmitHandler,
} from 'react-hook-form';
import type { z } from 'zod';

export type FormProps<
  Values extends FieldValues,
  Output extends FieldValues = Values,
> = {
  schema: z.ZodType<Output, Values>;
  defaultValues: DefaultValues<Values>;
  onSubmit: SubmitHandler<Output>;
  children: (props: { submit: () => Promise<unknown> }) => ReactNode;
};

export function Form<
  Values extends FieldValues,
  Output extends FieldValues = Values,
>({ schema, defaultValues, onSubmit, children }: FormProps<Values, Output>) {
  const resolver: Resolver<Values, unknown, Output> = async values => {
    const result = await schema.safeParseAsync(values);
    if (result.success) {
      return { values: result.data, errors: {} };
    }

    const errors: FieldErrors<Values> = {};
    for (const issue of result.error.issues) {
      const path = issue.path.length ? issue.path.join('.') : 'root.schema';
      if (!get(errors, path)) {
        set(errors, path, { type: issue.code, message: issue.message });
      }
    }
    return { values: {}, errors };
  };

  const methods = useForm<Values, unknown, Output>({ defaultValues, resolver });

  return (
    <FormProvider {...methods}>
      <Box flex={1}>
        <KeyboardAwareScrollView
          style={styles.scroll}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          bottomOffset={62}
          extraKeyboardSpace={42}
        >
          {children({ submit: methods.handleSubmit(onSubmit) })}
        </KeyboardAwareScrollView>
        <KeyboardToolbar />
      </Box>
    </FormProvider>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  content: { flexGrow: 1 },
});
