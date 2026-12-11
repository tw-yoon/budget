"use client";

import { useState } from "react";

// The <select> value of "New subcategory…"; no subcategory name holds a NUL.
const OTHER = "\0other";

/**
 * The subcategory half of a two-level category picker, as on the phone: every
 * known sub in a <select>, plus an entry to type a new one. Not a datalist
 * input, which only suggests subs matching the text it already holds — a row
 * that has a sub could never be switched to another.
 *
 * Key it on the category, so a new category starts back at the list.
 */
export function SubcategoryPicker({
  value,
  subs,
  onChange,
  onCommit,
  onKeyDown,
  disabled,
  className = "field",
  "aria-label": label = "Subcategory",
}: {
  value: string;
  subs: Iterable<string>;
  // Every edit: a pick, or each keystroke of a new sub.
  onChange?: (sub: string) => void;
  // A pick, or a typed sub once Enter or leaving the field settles it — for
  // callers that save as they go rather than on a Save button.
  onCommit?: (sub: string) => void;
  onKeyDown?: React.KeyboardEventHandler<HTMLSelectElement | HTMLInputElement>;
  disabled?: boolean;
  className?: string;
  "aria-label"?: string;
}) {
  const [typing, setTyping] = useState(false);
  const [text, setText] = useState("");

  if (typing) {
    const commit = () => {
      const typed = text.trim();
      // Nothing typed: back to the list, the sub unchanged.
      if (typed) onCommit?.(typed);
      else setTyping(false);
    };
    return (
      <input
        type="text"
        autoFocus
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          onChange?.(e.target.value);
        }}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === "Enter") commit();
          onKeyDown?.(e);
        }}
        placeholder="New subcategory"
        aria-label={`New ${label.toLowerCase()}`}
        disabled={disabled}
        className={className}
      />
    );
  }

  // The current sub stays listed even when nothing else uses it.
  const options = [...new Set([...subs, value])]
    .filter(Boolean)
    .sort((a, b) => a.localeCompare(b));
  return (
    <select
      value={value}
      onChange={(e) => {
        const next = e.target.value;
        if (next === OTHER) {
          setText("");
          setTyping(true);
          return;
        }
        onChange?.(next);
        onCommit?.(next);
      }}
      onKeyDown={onKeyDown}
      aria-label={label}
      disabled={disabled}
      className={className}
    >
      <option value="">No subcategory</option>
      {options.map((s) => (
        <option key={s} value={s}>
          {s}
        </option>
      ))}
      {/* Not the phone's "Other…": Plaid has a sub called "Other". */}
      <option value={OTHER}>New subcategory…</option>
    </select>
  );
}
