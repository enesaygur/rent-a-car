export type FieldError = { field: string; message: string };

export const ok = <T>(message: string, data: T) => ({
  success: true,
  message,
  data,
});

export const fail = (message: string, errors?: FieldError[]) => ({
  success: false,
  message,
  ...(errors && { errors }),
});
