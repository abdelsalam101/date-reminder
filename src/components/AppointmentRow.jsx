export default function AppointmentRow({ name, date, hour, checked, onToggleCheck }) {
  return (
    <div
      className={`flex items-center justify-between bg-gray-50 rounded-xl p-4 shadow-sm transition text-base ${
        checked ? "opacity-60 line-through" : "opacity-100"
      }`}
    >
      <div>
        <h3 className="font-semibold text-gray-800 text-lg">{name}</h3>
        <p className="text-gray-500 text-sm">
          {date} ({hour})
        </p>
      </div>

      <button
        onClick={onToggleCheck}
        className={`ml-4 px-4 py-1.5 rounded-lg text-white font-semibold text-base transition ${
          checked ? "bg-green-600" : "bg-gray-300 hover:bg-green-500"
        }`}
      >
        {checked ? "✓" : "☐"}
      </button>
    </div>
  );
}
