import * as z from "zod";

export const parseJSON = <TSchema extends z.ZodType>(
  content: string,
  schema: TSchema,
): z.output<TSchema> => {
  let value: unknown;

  try {
    value = JSON.parse(content);
  } catch (error) {
    throw new Error("Failed to parse the JSON content: the content is not JSON.", {
      cause: error,
    });
  }

  const result = schema.safeParse(value);

  if (!result.success) {
    throw new Error(`Failed to parse the JSON content: ${z.prettifyError(result.error)}`, {
      cause: result.error,
    });
  }

  return result.data;
};
