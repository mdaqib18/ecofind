export default function SearchBar({ value, onChange }) {
  return (
    <div className="flex items-center gap-3 bg-gray-100 rounded-2xl px-4 py-2 w-full">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search products..."
        className="flex-1 bg-transparent outline-none"
      />
    </div>
  )
}
