export type FixtureName =
  | "covered"
  | "uncovered"
  | "custom-infix"
  | "projects"
  | "overlapping-projects"
  | "missing-coverage-include"
  | "unsupported-vitest"
  | "invalid-vitest";

export type CommandResult = {
  readonly stdout: string;
  readonly stderr: string;
};
