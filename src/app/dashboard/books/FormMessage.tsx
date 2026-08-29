interface FormMessageProps {
  message?: string;
  success?: boolean;
}

export default function FormMessage({
  message,
  success,
}: Readonly<FormMessageProps>) {
  if (!message || success) {
    return null;
  }

  return (
    <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
      {message}
    </div>
  );
}
