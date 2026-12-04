import { describe, expect, it } from "vitest";
import * as z from "zod";

import { parseJSON } from "./json.ts";

const exampleSchema = z.object({ version: z.string() });

describe("parseJSON", () => {
  it("should return the content parsed with the schema", () => {
    expect(parseJSON("example file", '{"version":"5.0.5"}', exampleSchema)).toEqual({
      version: "5.0.5",
    });
  });

  it("should throw when the content is not valid JSON", () => {
    expect(() => parseJSON("example file", "{", exampleSchema)).toThrow(
      new Error("Failed to parse the example file: it is not valid JSON."),
    );
  });

  it("should throw when the content does not match the schema", () => {
    expect(() => parseJSON("example file", '{"version":5}', exampleSchema)).toThrow(
      new Error("Failed to parse the example file: it does not match the expected shape."),
    );
  });
});
