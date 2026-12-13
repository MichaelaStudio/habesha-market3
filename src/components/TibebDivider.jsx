export default function TibebDivider({ light = false }) {
  return (
    <div
      className={light ? 'tibeb-border-light' : 'tibeb-border'}
      role="separator"
      aria-hidden="true"
    />
  );
}
