"use client";

import React, { useState } from "react";
import { FaTimes } from "react-icons/fa";
import {
  MAX_SKILLS,
  MAX_SKILL_LENGTH,
  getSkillLengthError,
  parseSkills,
} from "@/lib/application-skills";

interface SkillsInputProps {
  id: string;
  skills: string[];
  onChange: (skills: string[]) => void;
  error: string;
  onError: (message: string) => void;
  inputRef: React.RefObject<HTMLInputElement>;
}

/**
 * Tag input: typing a comma, pressing Enter or leaving the field turns the text
 * into a removable tag, up to MAX_SKILLS.
 */
const SkillsInput: React.FC<SkillsInputProps> = ({ id, skills, onChange, error, onError, inputRef }) => {
  const [draft, setDraft] = useState("");
  const isFull = skills.length >= MAX_SKILLS;

  const addSkills = (text: string) => {
    const all = parseSkills([...skills, text].join(","));
    const kept = all.slice(0, MAX_SKILLS);
    const notAdded = all.slice(MAX_SKILLS);
    const tooLong = getSkillLengthError(kept);
    if (tooLong) {
      // Keep the text in the box so the applicant can shorten it.
      setDraft(text);
      onError(tooLong);
      return;
    }
    setDraft("");
    onChange(kept);
    onError(
      notAdded.length > 0 ? `You can add up to ${MAX_SKILLS} skills. Not added: ${notAdded.join(", ")}` : ""
    );
  };

  const removeSkill = (skill: string) => {
    onChange(skills.filter((s) => s !== skill));
    onError("");
    inputRef.current?.focus();
  };

  // The comma is caught here and not in onKeyDown because Android keyboards do not
  // report which key was pressed.
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    if (value.includes(",")) {
      addSkills(value);
    } else {
      setDraft(value);
      onError("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing) return;
    if (e.key === "Enter") {
      // Never submit the application from here: Enter means "add this skill".
      e.preventDefault();
      if (draft.trim()) addSkills(draft);
    } else if (e.key === "Backspace" && !draft && skills.length > 0) {
      removeSkill(skills[skills.length - 1]);
    }
  };

  // Lists and long text are read from the clipboard, because a single-line input
  // strips line breaks and maxLength would cut the text short without saying so.
  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    if (isFull) return;
    const pasted = e.clipboardData.getData("text");
    const { selectionStart, selectionEnd } = e.currentTarget;
    const text =
      draft.slice(0, selectionStart ?? draft.length) + pasted + draft.slice(selectionEnd ?? draft.length);
    if (text.length <= MAX_SKILL_LENGTH && !/[,;\r\n]/.test(pasted.trim())) return;
    e.preventDefault();
    const tooLong = getSkillLengthError(parseSkills(text));
    if (tooLong) {
      // Refuse the paste and leave the box as it was.
      onError(tooLong);
      return;
    }
    addSkills(text);
  };

  return (
    <div>
      <div
        className={`flex flex-wrap items-center gap-2 w-full px-3 py-2 sm:px-4 sm:py-3 border rounded-lg focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent transition-all duration-300 cursor-text ${error ? "border-red-500" : "border-gray-300"
          }`}
        onClick={(e) => {
          if (e.target === e.currentTarget) inputRef.current?.focus();
        }}
      >
        {skills.map((skill) => (
          <span
            key={skill}
            className="inline-flex items-center max-w-full gap-1 pl-3 pr-1 py-1 bg-blue-50 text-blue-800 border border-blue-200 rounded-full text-sm"
          >
            <span className="break-words min-w-0">{skill}</span>
            <button
              type="button"
              onClick={() => removeSkill(skill)}
              aria-label={`Remove ${skill}`}
              className="flex-shrink-0 flex items-center justify-center w-6 h-6 rounded-full hover:bg-blue-200 cursor-pointer"
            >
              <FaTimes className="text-xs" aria-hidden="true" />
            </button>
          </span>
        ))}
        <input
          ref={inputRef}
          id={id}
          type="text"
          autoComplete="off"
          value={draft}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onPaste={handlePaste}
          onBlur={() => {
            if (draft.trim()) addSkills(draft);
          }}
          readOnly={isFull}
          required={skills.length === 0}
          // One more than a skill may have, so the comma ending a full-length skill fits.
          maxLength={MAX_SKILL_LENGTH + 1}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-hint ${id}-error` : `${id}-hint`}
          className="flex-1 min-w-[8rem] py-1 bg-transparent outline-none text-sm sm:text-base"
          placeholder={isFull ? "" : skills.length === 0 ? "e.g., Selenium, Postman, JMeter" : "Add another skill"}
        />
      </div>
      <p id={`${id}-hint`} aria-live="polite" className="text-sm mt-1 text-gray-600">
        {skills.length === 0
          ? "Press Enter or comma after each skill."
          : `${skills.length} of ${MAX_SKILLS}`}
      </p>
      {error && (
        <p id={`${id}-error`} role="alert" className="text-red-500 text-sm mt-1">{error}</p>
      )}
    </div>
  );
};

export default SkillsInput;
