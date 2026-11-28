import {
  Controller,
  useFormContext,
  type FieldPathByValue,
  type FieldValues,
} from 'react-hook-form';
import { Box } from '@shared/ui/components/Box';
import { Input, type InputProps } from '@shared/ui/components/Input';
import { Text } from '@shared/ui/components/Text';

export type FormInputProps<Values extends FieldValues = FieldValues> = Omit<
  InputProps,
  'value' | 'defaultValue' | 'onChangeText' | 'error'
> & {
  name: FieldPathByValue<Values, string>;
  label: string;
};

export function FormInput<Values extends FieldValues = FieldValues>({
  name,
  label,
  onBlur,
  ...props
}: FormInputProps<Values>) {
  const { control } = useFormContext<Values>();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState: { error } }) => (
        <Box>
          <Text marginBottom="xs">{label}</Text>
          <Input
            accessibilityLabel={label}
            {...props}
            ref={field.ref}
            value={field.value ?? ''}
            onChangeText={field.onChange}
            onBlur={event => {
              field.onBlur();
              onBlur?.(event);
            }}
            error={!!error}
          />
          {error && (
            <Text
              variant="caption"
              color="negative"
              accessibilityLiveRegion="polite"
            >
              {error.message}
            </Text>
          )}
        </Box>
      )}
    />
  );
}
