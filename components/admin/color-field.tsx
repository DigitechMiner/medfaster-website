"use client";

import type { TextFieldClientComponent } from "payload";
import { TextInput, useField } from "@payloadcms/ui";

const HEX6 = /^#[0-9a-f]{6}$/i;

// Expands #abc to #aabbcc so the colour picker can show it
function forPicker(value: string) {
  const text = value.trim();
  if (HEX6.test(text)) return text;
  const short = text.match(/^#([0-9a-f])([0-9a-f])([0-9a-f])$/i);
  return short ? `#${short[1]}${short[1]}${short[2]}${short[2]}${short[3]}${short[3]}` : "#ffffff";
}

// Colour picker plus the hex code, for Site Settings → Buttons
export const ColorField: TextFieldClientComponent = ({ field, path, readOnly }) => {
  const { value, setValue, showError, errorMessage } = useField<string>({ path });
  const current = typeof value === "string" ? value : "";
  const label = typeof field.label === "string" ? field.label : field.name;

  return (
    <TextInput
      path={path}
      label={label}
      value={current}
      readOnly={readOnly}
      showError={showError}
      Error={showError && errorMessage ? <div className="field-error">{errorMessage}</div> : undefined}
      description="Hex code such as #F3651B, or transparent."
      onChange={(event: React.ChangeEvent<HTMLInputElement>) => setValue(event.target.value)}
      BeforeInput={
        <input
          type="color"
          aria-label={`${label}: pick a colour`}
          value={forPicker(current)}
          disabled={readOnly}
          onChange={(event) => setValue(event.target.value.toUpperCase())}
          style={{
            width: 40,
            height: 40,
            padding: 2,
            marginRight: 8,
            border: "1px solid var(--theme-elevation-150)",
            borderRadius: 6,
            background: current.toLowerCase() === "transparent" ? "repeating-conic-gradient(#ddd 0 25%, #fff 0 50%) 50% / 12px 12px" : "var(--theme-input-bg)",
            cursor: readOnly ? "default" : "pointer",
            flexShrink: 0,
          }}
        />
      }
    />
  );
};
