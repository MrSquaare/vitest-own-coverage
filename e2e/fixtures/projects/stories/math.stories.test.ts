import { expect, it } from "vitest";

import { double } from "../src/math.ts";

it("should render the double story", () => {
  expect(double(3)).toEqual(6);
});
