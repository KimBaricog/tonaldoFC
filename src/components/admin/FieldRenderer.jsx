import ListField from "./ListField";
import { safeUrl } from "../../lib/social";
import "./style/admin.css";

// Renders one schema field. `path` is like "faq.items.2.question" (also used to jump here from the preview).
export default function FieldRenderer({ field, value, onChange, path, focus }) {
  if (field.type === "list")
    return (
      <ListField
        field={field}
        value={value}
        onChange={onChange}
        path={path}
        focus={focus}
      />
    );
  if (field.type === "select") {
    return (
      <label className="cx-field">
        <span>{field.label}</span>
        <select
          data-field={path}
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
        >
          {field.options.map(([id, name]) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </select>
      </label>
    );
  }
  const bad = field.type === "url" && value && !safeUrl(value);
  const Tag = field.type === "textarea" ? "textarea" : "input";
  return (
    <label className="cx-field">
      <span>{field.label}</span>
      <Tag
        data-field={path}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        {...(Tag === "textarea" ? { rows: 3 } : { type: "text" })}
      />
      {bad && (
        <small className="cx-bad">
          That doesn't look like a web address. Use something like
          https://instagram.com/yourclub
        </small>
      )}
      {field.hint && <small>{field.hint}</small>}
    </label>
  );
}
