export default function StatCard({ label, value }) {
  return (
    <div className="bg-[#f4f5f9] border border-gray-100 rounded-2xl p-6 hover:bg-gray-50 transition">
      <p className="text-sm font-medium text-slate-600 mb-3">{label}</p>
      <p className="text-4xl font-bold font-display text-slate-900">{value}</p>
    </div>
  )
}
