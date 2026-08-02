"use client";

import { useCallback, useState } from "react";

export interface EncryptionState<T = unknown> {
  success: boolean;
  message: string;
  data: T | null;
}

type EncryptionAction<TInput, TResult> = (
  payload: TInput
) => Promise<EncryptionState<TResult>>;

interface UseEncryptionStateOptions<TResult> {
  initialState: EncryptionState<TResult>;
  onSuccess?: (state: EncryptionState<TResult>) => void;
  onError?: (state: EncryptionState<TResult>) => void;
}

export function useEncryptionState<TInput, TResult>(
  action: EncryptionAction<TInput, TResult>,
  options: UseEncryptionStateOptions<TResult>
) {
  const [state, setState] = useState(options.initialState);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const execute = useCallback(
    async (payload: TInput) => {
      setLoading(true);
      setError(null);

      try {
        const response = await action(payload);

        setState(response);

        if (response.success) {
          options.onSuccess?.(response);
        } else {
          options.onError?.(response);
        }

        return response;
      } catch (err) {
        const e =
          err instanceof Error
            ? err
            : new Error("Something went wrong.");

        setError(e);

        const failedState: EncryptionState<TResult> = {
          success: false,
          message: e.message,
          data: null,
        };

        setState(failedState);
        options.onError?.(failedState);

        return failedState;
      } finally {
        setLoading(false);
      }
    },
    [action, options]
  );

  return [state, execute, loading, error] as const;
}