"use client";

import {
  FormProvider,
  UseFormReturn,
  FieldValues,
} from "react-hook-form";

interface FormProps<T extends FieldValues> {
  methods: UseFormReturn<T>;
  onSubmit: (data: T) => void;
  children: React.ReactNode;
  className?: string;
}

export function Form<T extends FieldValues>({
  methods,
  onSubmit,
  children,
  className,
}: Readonly<FormProps<T>>) {
  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit)}
        className={className}
      >
        {children}
      </form>
    </FormProvider>
  );
}