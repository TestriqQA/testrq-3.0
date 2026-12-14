import { describe, expect, it } from "vitest";
import { MAX_SKILL_LENGTH, getSkillsError, parseSkills } from "../application-skills";

const skills = (n: number) => Array.from({ length: n }, (_, i) => `Skill ${i + 1}`);

describe("parseSkills", () => {
  it("splits on commas and keeps multi-word skills whole", () => {
    expect(parseSkills("Selenium,Test Planning , CI/CD, C++")).toEqual([
      "Selenium",
      "Test Planning",
      "CI/CD",
      "C++",
    ]);
  });

  it("splits a list pasted with semicolons or line breaks", () => {
    expect(parseSkills("Selenium; Postman\r\nJMeter")).toEqual(["Selenium", "Postman", "JMeter"]);
  });

  it("drops blanks, stray symbols and repeats in any case", () => {
    expect(parseSkills(", Java,, - , java ,JAVA")).toEqual(["Java"]);
  });
});

describe("getSkillsError", () => {
  it("accepts 1 to 7 skills", () => {
    expect(getSkillsError(skills(1))).toBe("");
    expect(getSkillsError(skills(7))).toBe("");
  });

  it("rejects an empty list and 8 skills", () => {
    expect(getSkillsError([])).toMatch(/at least one/);
    expect(getSkillsError(skills(8))).toMatch(/no more than 7/);
  });

  it("rejects a paragraph entered as one skill", () => {
    expect(getSkillsError(["x".repeat(MAX_SKILL_LENGTH)])).toBe("");
    expect(getSkillsError(["x".repeat(MAX_SKILL_LENGTH + 1)])).toMatch(/50 characters or fewer/);
  });
});
