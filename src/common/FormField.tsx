import type { FieldError, UseFormRegisterReturn } from "react-hook-form";
import Input from "./Input";
import type { ReactNode } from "react";
import FormError from "./FormError";

interface FormFieldProps {
  label: string;
  placeholder?: string;
  register?: UseFormRegisterReturn;
  error?: FieldError;
  type?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  inputClassName?: string;
  customField?: string;
  value?: string;
  labelClassName?: string;
  disabled?: boolean;
  readOnly?: boolean;
  rightIconClick?: () => void;
}
export default function FormField({
  label,
  register,
  error,
  type,
  inputClassName,
  labelClassName,
  customField,
  leftIcon,
  rightIcon,
  value,
  disabled,
  readOnly,
  placeholder,
  rightIconClick,
}: FormFieldProps) {
  return (
    <div className="space-y-1">
      <label className={`block text-sm   ${labelClassName}`}>{label}</label>
      <Input
        {...register}
        type={type}
        value={value}
        placeholder={placeholder}
        disabled={disabled}
        readOnly={readOnly}
        leftIcon={leftIcon}
        rightIcon={rightIcon}
        inputClassName={inputClassName}
        rightIconClick={rightIconClick}
      />

      {error && <FormError message={error.message} />}
      {customField ? (
        <p className="text-[11px] pt-1 pl-1 text-orange-500 ">{customField}</p>
      ) : (
        ""
      )}
    </div>
  );
}
