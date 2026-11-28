import type { ReactNode } from 'react';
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
      {children({ submit: methods.handleSubmit(onSubmit) })}
    </FormProvider>
  );
}
