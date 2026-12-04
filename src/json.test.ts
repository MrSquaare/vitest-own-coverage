import { describe, expect, it } from "vitest";
import * as z from "zod";

import { parseJSON } from "./json.ts";

const exampleSchema = z.object({ version: z.string() });

describe("parseJSON", () => {
  it("should return the content parsed with the schema", () => {
    expect(parseJSON('{"version":"5.0.5"}', exampleSchema)).toEqual({
      version: "5.0.5",
    });
  });

  it("should throw when the content is not valid JSON", () => {
    expect(() => parseJSON("{", exampleSchema)).toThrow(
      new Error("Failed to parse the JSON content: the content is not JSON."),
    );
  });

  it("should throw when the content does not match the schema", () => {
    expect(() => parseJSON('{"version":5}', exampleSchema)).toThrow(
      new Error(
        "Failed to parse the JSON content: ✖ Invalid input: expected string, received number\n  → at version",
      ),
    );
  });
});
