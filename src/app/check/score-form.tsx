import Form from "next/form";
import { FocusHeading } from "@/components/focus-on-mount";
import { FIELDS, type FieldErrors, type RawValues } from "@/lib/score";

/**
 * Plain GET form: works without JavaScript (full page load) and, once
 * hydrated, next/form turns it into a client-side navigation.
 */
export function ScoreForm({
  values,
  errors,
  pending = false,
}: {
  values?: RawValues;
  errors?: FieldErrors;
  /** True for the prerendered shell before the request-time form streams in. */
  pending?: boolean;
}) {
  const errorList = errors
    ? FIELDS.filter((f) => errors[f.name]).map((f) => ({
        name: f.name,
        message: errors[f.name]!,
      }))
    : [];

  return (
    <div className="mt-8">
      {errorList.length > 0 && (
        <div
          className="mb-6 rounded-lg border-2 border-red-700 bg-red-50 p-4"
          aria-labelledby="error-summary-title"
        >
          <FocusHeading
            id="error-summary-title"
            className="font-semibold text-red-800"
          >
            There {errorList.length === 1 ? "is a problem" : `are ${errorList.length} problems`} with your answers
          </FocusHeading>
          <ul className="mt-2 list-disc pl-5">
            {errorList.map((e) => (
              <li key={e.name}>
                <a href={`#${e.name}`} className="text-red-800 underline">
                  {e.message}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <Form
        action="/check"
        noValidate
        data-pending={pending || undefined}
        className="rounded-lg border border-slate-200 bg-white p-4 sm:p-6"
        aria-labelledby="form-title"
      >
        <h2 id="form-title" className="text-xl font-semibold">
          Your credit habits
        </h2>
        <div className="mt-4 space-y-5">
          {FIELDS.map((field) => {
            const error = errors?.[field.name];
            const hintId = `${field.name}-hint`;
            const errorId = `${field.name}-error`;
            return (
              <div key={field.name}>
                <label htmlFor={field.name} className="block font-medium">
                  {field.label}
                  {field.unit && (
                    <span className="font-normal text-slate-600"> ({field.unit})</span>
                  )}
                </label>
                <p id={hintId} className="text-sm text-slate-600">
                  {field.hint}
                </p>
                {error && (
                  <p id={errorId} className="mt-1 text-sm font-medium text-red-700">
                    <span className="sr-only">Error: </span>
                    {error}
                  </p>
                )}
                <input
                  id={field.name}
                  name={field.name}
                  type="number"
                  inputMode="numeric"
                  required
                  min={field.min}
                  max={field.max}
                  step={1}
                  defaultValue={values?.[field.name] ?? field.defaultValue}
                  aria-describedby={error ? `${hintId} ${errorId}` : hintId}
                  aria-invalid={error ? true : undefined}
                  className={`mt-2 block w-full rounded-md border bg-white px-3 py-2 text-base tabular-nums sm:max-w-xs ${
                    error ? "border-2 border-red-700" : "border-slate-400"
                  }`}
                />
              </div>
            );
          })}
        </div>
        <button
          type="submit"
          className="mt-6 w-full rounded-lg bg-indigo-800 px-5 py-3 font-semibold text-white hover:bg-indigo-900 sm:w-auto"
        >
          Calculate
        </button>
      </Form>
    </div>
  );
}
