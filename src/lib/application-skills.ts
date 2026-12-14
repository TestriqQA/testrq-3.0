/**
 * Rules for the "Skills, Tools & Frameworks" field on the careers application
 * form. Shared by the form and /api/apply-job so the two can never disagree.
 */
export const MAX_SKILLS = 7;
/** Long enough for "Behaviour-Driven Development (Cucumber)", too short for a paragraph. */
export const MAX_SKILL_LENGTH = 50;

/**
 * Splits a comma-separated list into skills. Semicolons and line breaks count as
 * separators too, for lists pasted from a CV. Blank entries, entries with no letter
 * or digit, and repeats (ignoring case) are dropped.
 */
export function parseSkills(text: string): string[] {
  const seen = new Set<string>();
  return text
    .split(/[,;\r\n]+/)
    .map((skill) => skill.trim().replace(/\s+/g, " "))
    .filter((skill) => {
      const key = skill.toLowerCase();
      if (!/[\p{L}\p{N}]/u.test(skill) || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
}

/** Message to show the applicant, or "" when the list is valid. */
export function getSkillsError(skills: string[]): string {
  if (skills.length === 0) return "Please add at least one skill";
  if (skills.length > MAX_SKILLS) return `Please add no more than ${MAX_SKILLS} skills`;
  if (skills.some((skill) => skill.length > MAX_SKILL_LENGTH)) {
    return `Please keep each skill to ${MAX_SKILL_LENGTH} characters or fewer, and separate skills with commas`;
  }
  return "";
}
