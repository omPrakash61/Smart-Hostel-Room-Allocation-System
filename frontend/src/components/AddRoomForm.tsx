import React, { useState } from "react";
import { useRooms } from "../context/RoomsContext";

export const AddRoomForm: React.FC = () => {
  const { addRoom } = useRooms();

  const [roomNo, setRoomNo] = useState("");
  const [capacity, setCapacity] = useState(1);
  const [hasAC, setHasAC] = useState(false);
  const [hasWash, setHasWash] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);
    try {
      const created = await addRoom({
        roomNo,
        capacity,
        hasAC,
        hasAttachedWashroom: hasWash,
      });
      if (created) {
        setStatus("✅ Room added!");
        // reset form
        setRoomNo("");
        setCapacity(1);
        setHasAC(false);
        setHasWash(false);
      } else {
        setStatus("❌ Failed to add room");
      }
    } catch (err) {
      setStatus(`❌ ${String(err)}`);
    }
  };

  return (
    <section className="max-w-xl mx-auto p-4 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Add New Room</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-medium">Room Number</label>
          <input
            type="text"
            required
            value={roomNo}
            onChange={(e) => setRoomNo(e.target.value)}
            className="mt-1 w-full border rounded px-2 py-1"
          />
        </div>

        <div>
          <label className="block font-medium">Capacity</label>
          <input
            type="number"
            min={1}
            required
            value={capacity}
            onChange={(e) => setCapacity(parseInt(e.target.value, 10))}
            className="mt-1 w-full border rounded px-2 py-1"
          />
        </div>

        <div className="flex items-center space-x-4">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={hasAC}
              onChange={(e) => setHasAC(e.target.checked)}
              className="mr-2"
            />
            AC
          </label>

          <label className="flex items-center">
            <input
              type="checkbox"
              checked={hasWash}
              onChange={(e) => setHasWash(e.target.checked)}
              className="mr-2"
            />
            Attached Washroom
          </label>
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700"
        >
          Add Room
        </button>

        {status && <p className="mt-2">{status}</p>}
      </form>
    </section>
  );
};