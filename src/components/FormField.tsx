"use client";

import {
  Control,
  Controller,
  FieldPath,
  FieldValues,
} from "react-hook-form";

interface Option {
  label: string;
  value: string;
}

interface FormFieldProps<T extends FieldValues> {
  control?: Control<T>;
  name: FieldPath<T>;

  label: string;

  placeholder?: string;

  type?: React.HTMLInputTypeAttribute;

  disabled?: boolean;

  textarea?: boolean;

  select?: boolean;

  options?: Option[];
}

export default function FormField<T extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  type = "text",
  disabled = false,
  textarea = false,
  select = false,
  options = [],
}: Readonly<FormFieldProps<T>>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            {label}
          </label>

          {textarea ? (
            <textarea
              {...field}
              rows={4}
              placeholder={placeholder}
              disabled={disabled}
              className={`w-full rounded-lg border px-4 py-3 outline-none transition
                ${
                  fieldState.error
                    ? "border-red-500"
                    : "border-gray-300 focus:border-indigo-500"
                }`}
            />
          ) : select ? (
            <select
              {...field}
              disabled={disabled}
              className={`w-full rounded-lg border px-4 py-3 outline-none transition
                ${
                  fieldState.error
                    ? "border-red-500"
                    : "border-gray-300 focus:border-indigo-500"
                }`}
            >
              <option value="">
                Select {label}
              </option>

              {options.map((option) => (
                <option
                  key={option.value}
                  value={option.value}
                >
                  {option.label}
                </option>
              ))}
            </select>
          ) : (
            <input
              {...field}
              type={type}
              placeholder={placeholder}
              disabled={disabled}
              className={`w-full rounded-lg border px-4 py-3 outline-none transition
                ${
                  fieldState.error
                    ? "border-red-500"
                    : "border-gray-300 focus:border-indigo-500"
                }`}
            />
          )}

          {fieldState.error && (
            <p className="text-sm text-red-500">
              {fieldState.error.message}
            </p>
          )}
        </div>
      )}
    />
  );
}