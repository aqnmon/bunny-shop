
export default function FormField({ label, name, error, children }) {
  return (
    <div className="field">
      <label htmlFor={name} className="field__label">{label}</label>
      {children}
      {error && <p id={`${name}-error`} className="field__error" role="alert">{error}</p>}
    </div>
  )
}


export function FieldGroup({ legend, name, error, children }) {
  return (
    <fieldset className="field field--group">
      <legend className="field__label">{legend}</legend>
      <div className="field__options">{children}</div>
      {error && <p id={`${name}-error`} className="field__error" role="alert">{error}</p>}
    </fieldset>
  )
}
