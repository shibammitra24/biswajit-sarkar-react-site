/* A labelled form control. note: extra words after the label, such as "optional". */
export default function FormField({ label, note, wide, children }) {
  return (
    <label className={wide ? 'query-field is-wide' : 'query-field'}>
      <span>
        {label}
        {note && <small> ({note})</small>}
      </span>
      {children}
    </label>
  );
}
