"use client";

import { useEffect, useState } from "react";
import type { TextFieldClientComponent } from "payload";
import { SelectInput, useField } from "@payloadcms/ui";
import { BUILT_IN_STYLES, customStyleKey } from "@/lib/buttons";

type Option = { label: string; value: string };

const DEFAULT_OPTION: Option = { label: "Default (as designed)", value: "" };
const BUILT_IN: Option[] = BUILT_IN_STYLES.map((style) => ({ label: style.label, value: style.value }));

// "Button Style" under every button field: Default, the built-in styles and
// any style added in Settings → Site Settings → Buttons → Added Styles.
export const ButtonStyleField: TextFieldClientComponent = ({ field, path, readOnly }) => {
  const { value, setValue } = useField<string>({ path });
  const [added, setAdded] = useState<Option[]>([]);
  const current = typeof value === "string" ? value : "";

  useEffect(() => {
    let active = true;
    fetch("/api/globals/site-settings?depth=0", { credentials: "include" })
      .then((response) => (response.ok ? response.json() : null))
      .then((settings) => {
        const rows: { name?: string }[] = settings?.buttons?.customStyles ?? [];
        const options = rows
          .map((row) => ({ label: String(row.name ?? "").trim(), value: customStyleKey(String(row.name ?? "")) }))
          .filter((option) => option.label && option.value);
        if (active) setAdded(options);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const options = [DEFAULT_OPTION, ...BUILT_IN, ...added];
  // A style that was renamed or removed still shows, so it can be changed
  if (current && !options.some((option) => option.value === current)) {
    options.push({ label: `${current} (no longer in Site Settings)`, value: current });
  }

  return (
    <SelectInput
      path={path}
      name={field.name}
      label={typeof field.label === "string" ? field.label : "Button Style"}
      description="Default keeps the style this button was designed with. Styles are set in Settings → Site Settings → Buttons."
      options={options}
      value={current}
      readOnly={readOnly}
      isClearable={false}
      onChange={(selected) => {
        const option = Array.isArray(selected) ? selected[0] : selected;
        setValue(option && typeof option === "object" && "value" in option ? String(option.value ?? "") : "");
      }}
    />
  );
};
