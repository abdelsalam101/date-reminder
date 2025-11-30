import { useState, useEffect, useRef } from "react";
import AppointmentCard from "./components/AppointmentCard";
import AddAppointmentForm from "./components/AddAppointmentForm";

export default function App() {
  const [appointments, setAppointments] = useState([]);
  const loaded = useRef(false);

  // Load from localStorage once
  useEffect(() => {
    if (loaded.current) return;
    loaded.current = true;

    const stored = localStorage.getItem("appointments");
    if (stored) setAppointments(JSON.parse(stored));
  }, []);

  // Save whenever appointments change
  useEffect(() => {
    localStorage.setItem("appointments", JSON.stringify(appointments));
  }, [appointments]);

  const handleAdd = (newAppointment) => {
    setAppointments((prev) => [...prev, newAppointment]);
  };

  const handleDeleteAll = () => {
    setAppointments([]);
  };

  const handleToggleCheck = (id) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, checked: !a.checked } : a))
    );
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 py-6 px-4">
      <div className="max-w-2xl w-full space-y-6">
        <h1 className="text-3xl font-bold text-center text-gray-800">
          You have{" "}
          <span className="text-blue-600">{appointments.length}</span>{" "}
          appointments today
        </h1>

        <AddAppointmentForm onAdd={handleAdd} />

        <div className="bg-white shadow-xl rounded-2xl p-6 min-h-[250px] flex flex-col items-center justify-center">
          {appointments.length > 0 ? (
            <AppointmentCard
              appointments={appointments}
              onToggleCheck={handleToggleCheck}
            />
          ) : (
            <p className="text-gray-400 text-base font-medium">
              There are no appointments today.
            </p>
          )}
        </div>

        <div className="flex justify-center">
          <button
            onClick={handleDeleteAll}
            className="bg-red-500 hover:bg-red-600 text-white font-semibold px-6 py-2 rounded-xl text-base shadow-md transition"
          >
            DELETE ALL
          </button>
        </div>
      </div>
    </div>
  );
}
