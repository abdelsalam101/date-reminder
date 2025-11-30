import { useState } from "react";

export default function AddAppointmentForm({ onAdd }) {
  const [form, setForm] = useState({
    name: "",
    date: "",
    hour: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.date || !form.hour) return;

    const newAppointment = {
      id: Date.now(),
      ...form,
      checked: false,
    };

    onAdd(newAppointment);
    setForm({ name: "", date: "", hour: "" });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-md rounded-2xl p-4 space-y-3 text-base"
    >
      <input
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
        className="w-full border border-gray-300 focus:border-blue-400 focus:ring-1 focus:ring-blue-100 p-2 rounded-lg transition"
      />
      <input
        type="date"
        name="date"
        value={form.date}
        onChange={handleChange}
        className="w-full border border-gray-300 focus:border-blue-400 focus:ring-1 focus:ring-blue-100 p-2 rounded-lg transition"
      />
      <input
        type="time"
        name="hour"
        value={form.hour}
        onChange={handleChange}
        className="w-full border border-gray-300 focus:border-blue-400 focus:ring-1 focus:ring-blue-100 p-2 rounded-lg transition"
      />
      <button
        type="submit"
        className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-4 py-2 rounded-xl text-base shadow-md transition w-full"
      >
        Add Appointment
      </button>
    </form>
  );
}
