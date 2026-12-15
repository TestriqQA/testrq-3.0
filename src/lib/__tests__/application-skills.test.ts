import { describe, expect, it } from "vitest";
import { MAX_SKILL_LENGTH, getSkillLengthError, getSkillsError, parseSkills } from "../application-skills";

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
  it("accepts 3 to 7 skills", () => {
    expect(getSkillsError(skills(3))).toBe("");
    expect(getSkillsError(skills(7))).toBe("");
  });

  it("rejects fewer than 3 skills and more than 7", () => {
    expect(getSkillsError([])).toMatch(/at least 3/);
    expect(getSkillsError(skills(2))).toMatch(/at least 3/);
    expect(getSkillsError(skills(8))).toMatch(/no more than 7/);
  });

  it("rejects a paragraph entered as one skill", () => {
    const tooLong = "x".repeat(MAX_SKILL_LENGTH + 1);
    expect(getSkillsError([...skills(2), "x".repeat(MAX_SKILL_LENGTH)])).toBe("");
    expect(getSkillsError([...skills(2), tooLong])).toMatch(/25 characters or fewer/);
  });

  it("does not apply the minimum while skills are still being added", () => {
    expect(getSkillLengthError(skills(1))).toBe("");
    expect(getSkillLengthError(["x".repeat(MAX_SKILL_LENGTH + 1)])).toMatch(/25 characters or fewer/);
  });
});
