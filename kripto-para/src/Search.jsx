export default function Search({ value, onChange }) {
  return <input aria-label="Para birimi ara" placeholder="Para birimi ara..." value={value} onChange={(e) => onChange(e.target.value)} />;
}
