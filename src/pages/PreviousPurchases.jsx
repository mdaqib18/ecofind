export default function PreviousPurchases() {
  // Placeholder page – in a real app, fetch user's orders
  const purchases = []

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Previous Purchases</h2>
      {purchases.length === 0 ? (
        <div className="text-gray-500">No purchases yet.</div>
      ) : (
        <ul className="space-y-3">
          {purchases.map(p => (
            <li key={p.id} className="card p-4 flex items-center justify-between">
              <div>
                <div className="font-semibold">{p.title}</div>
                <div className="text-sm text-gray-500">₹{p.price}</div>
              </div>
              <button className="btn">View</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
