import { describe, expect } from "vitest";

import { test } from "../lib/test.ts";

describe("projects", () => {
  test.override({ fixture: "projects" });

  test("should check only the test files of the given projects", ({ workspace }) => {
    const result = workspace.run(["--project", "unit"]);

    expect(result.stdout).toMatchSnapshot();
  });

  test("should check the test files of every project by default", ({ workspace }) => {
    const result = workspace.run([], { exitCode: 1 });

    expect(result.stdout).toMatchSnapshot();
  });
});
