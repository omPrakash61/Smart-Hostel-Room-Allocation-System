import React from "react";
import { useRooms } from "../context/RoomsContext";

export const RoomList: React.FC = () => {
  const { rooms } = useRooms();

  if (rooms.length === 0) return <p className="text-center">No rooms yet.</p>;

  return (
    <section className="overflow-x-auto">
      <table className="min-w-full bg-white border">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-2">Room No.</th>
            <th className="px-4 py-2">Capacity</th>
            <th className="px-4 py-2">AC</th>
            <th className="px-4 py-2">Washroom</th>
          </tr>
        </thead>
        <tbody>
          {rooms.map((r) => (
            <tr key={r.id} className="border-t">
              <td className="px-4 py-2">{r.roomNo}</td>
              <td className="px-4 py-2 text-center">{r.capacity}</td>
              <td className="px-4 py-2 text-center">
                {r.hasAC ? "✅" : "❌"}
              </td>
              <td className="px-4 py-2 text-center">
                {r.hasAttachedWashroom ? "✅" : "❌"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};