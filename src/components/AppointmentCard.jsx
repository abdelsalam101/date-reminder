import AppointmentRow from "./AppointmentRow";

export default function AppointmentCard({ appointments, onToggleCheck }) {
  return (
    <div className="w-full space-y-4">
      {appointments.map((appt) => (
        <AppointmentRow
          key={appt.id}
          {...appt}
          onToggleCheck={() => onToggleCheck(appt.id)}
        />
      ))}
    </div>
  );
}
