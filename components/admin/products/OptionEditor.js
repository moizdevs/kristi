import { Plus, Trash2, X } from "lucide-react";
import Button from "@/components/ui/Button";
import Field from "./Field";

/** One variant option (for example Size) with its list of values. */
export default function OptionEditor({
  option,
  index,
  onNameChange,
  onRemove,
  onValueChange,
  onAddValue,
  onRemoveValue,
}) {
  const nameId = `option-name-${index}`;

  return (
    <div className="flex flex-col gap-4 rounded-sm border border-line bg-cream p-4">
      <div className="flex items-end gap-3">
        <div className="flex-1">
          <Field id={nameId} label="Option name">
            <input
              id={nameId}
              type="text"
              placeholder="Size, Color or Material"
              value={option.name}
              onChange={(e) => onNameChange(e.target.value)}
              className="field"
            />
          </Field>
        </div>
        <Button
          variant="outline-danger"
          onClick={onRemove}
          aria-label={`Remove option ${option.name || index + 1}`}
          className="px-3!"
        >
          <Trash2 size={18} />
        </Button>
      </div>

      <div className="flex flex-col gap-2">
        <span className="field-label">Option values</span>
        {option.values.map((value, valIndex) => (
          <div key={valIndex} className="flex gap-2">
            <input
              type="text"
              placeholder={`Value ${valIndex + 1}`}
              aria-label={`Option ${index + 1} value ${valIndex + 1}`}
              value={value}
              onChange={(e) => onValueChange(valIndex, e.target.value)}
              className="field flex-1"
            />
            {option.values.length > 1 && (
              <button
                type="button"
                onClick={() => onRemoveValue(valIndex)}
                aria-label={`Remove value ${valIndex + 1}`}
                className="cursor-pointer rounded-sm p-3 text-muted transition-colors duration-300 ease-luxe hover:text-danger"
              >
                <X size={18} />
              </button>
            )}
          </div>
        ))}
        <div>
          <Button variant="outline" size="sm" onClick={onAddValue}>
            <Plus size={14} />
            Add another value
          </Button>
        </div>
      </div>
    </div>
  );
}
