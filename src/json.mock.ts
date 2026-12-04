import { vi } from "vitest";

import { parseJSON } from "./json.ts";

vi.mock("./json.ts", async (importActual) => {
  const actual = await importActual<typeof import("./json.ts")>();

  return {
    ...actual,
    parseJSON: vi.fn(actual.parseJSON),
  };
});

export const mockedParseJSON = vi.mocked(parseJSON);
