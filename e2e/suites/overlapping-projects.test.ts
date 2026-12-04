import { describe, expect } from "vitest";

import { test } from "../lib/test.ts";

describe("overlapping-projects", () => {
  test.override({ fixture: "overlapping-projects" });

  test("should fail when a test file runs in several projects", ({ workspace }) => {
    const result = workspace.run([], { exitCode: 1 });
    const [message] = result.stderr.split("\n");

    expect({ stdout: result.stdout, message }).toMatchSnapshot();
  });

  test("should check a test file of several projects in the given project", ({ workspace }) => {
    const result = workspace.run(["--project", "unit"]);

    expect(result.stdout).toMatchSnapshot();
  });
});
