import type * as z from "zod";

export const parseJSON = <TSchema extends z.ZodType>(
  source: string,
  content: string,
  schema: TSchema,
): z.output<TSchema> => {
  let value: unknown;

  try {
    value = JSON.parse(content);
  } catch (error) {
    throw new Error(`Failed to parse the ${source}: it is not valid JSON.`, { cause: error });
  }

  const result = schema.safeParse(value);

  if (!result.success) {
    throw new Error(`Failed to parse the ${source}: it does not match the expected shape.`, {
      cause: result.error,
    });
  }

  return result.data;
};
