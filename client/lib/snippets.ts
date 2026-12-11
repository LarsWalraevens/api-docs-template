/** Pretty-prints a value as JSON, for use in code samples. */
export const json = (value: unknown) => JSON.stringify(value, null, 2);
