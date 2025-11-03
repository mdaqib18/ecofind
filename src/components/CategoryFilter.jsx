const CATEGORIES = ['All', 'Electronics', 'Furniture', 'Clothing', 'Books', 'Home']

export default function CategoryFilter({ value, onChange }) {
  return (
    <select
      className="bg-white border rounded-xl px-3 py-2"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
    </select>
  )
}

export { CATEGORIES }
