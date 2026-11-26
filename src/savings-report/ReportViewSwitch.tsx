import { useId } from "react";

import type { ReportView } from "../reportNavigation";

const viewOptions: ReadonlyArray<{ value: ReportView; label: string }> = [
  { value: "access", label: "לפי זמינות למשיכה" },
  { value: "purpose", label: "לפי ייעוד" },
  { value: "product-type", label: "לפי סוג מוצר" },
  { value: "provider", label: "לפי גוף מנהל" },
];

export function ReportViewSwitch({ view, onChange }: { view: ReportView; onChange: (view: ReportView) => void }) {
  const groupName = useId();

  return (
    <div className="view-switch" role="radiogroup" aria-label="אופן תצוגה">
      {viewOptions.map(({ value, label }) => (
        <label key={value}>
          <input
            name={groupName}
            type="radio"
            value={value}
            checked={view === value}
            onChange={() => onChange(value)}
          />
          <span>{label}</span>
        </label>
      ))}
    </div>
  );
}
