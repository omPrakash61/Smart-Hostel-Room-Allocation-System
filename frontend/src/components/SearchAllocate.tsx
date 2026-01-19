
import React, { useState } from "react";
import { searchRooms } from "../api";
import { allocateRoom } from "../utils/allocator";
import type { Room } from "../types";

export const SearchAllocate: React.FC = () => {
  const [minCap, setMinCap] = useState(1);
  const [needsAC, setNeedsAC] = useState<null | boolean>(null);
  const [needsWash, setNeedsWash] = useState<null | boolean>(null);
  const [results, setResults] = useState<Room[]>([]);
  const [allocation, setAllocation] = useState<Room | null>(null);
  const [msg, setMsg] = useState<string>("");

  const handleSearch = async () => {
    setMsg("");
    const rooms = await searchRooms(
      minCap,
      needsAC,
      needsWash
    );
    setResults(rooms);
    setAllocation(null);
  };

  const handleAllocate = () => {
    const room = allocateRoom(
      results,
      minCap,
      needsAC ?? false,
      needsWash ?? false
    );
    if (room) {
      setAllocation(room);
      setMsg(`✅ Allocated Room ${room.roomNo}`);
    } else {
      setAllocation(null);
      setMsg("❌ No room available");
    }
  };

  return (
    <section className="max-w-xl mx-auto p-4 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Search & Allocate</h2>

      <div className="space-y-4">
        {/* Capacity */}
        <div>
          <label className="block font-medium">Minimum Capacity</label>
          <input
            type="number"
            min={1}
            value={minCap}
            onChange={(e) => setMinCap(parseInt(e.target.value, 10))}
            className="mt-1 w-full border rounded px-2 py-1"
          />
        </div>

        {/* AC */}
        <div>
          <label className="block font-medium">Require AC?</label>
          <select
            value={needsAC === null ? "" : needsAC ? "yes" : "no"}
            onChange={(e) => {
              const v = e.target.value;
              setNeedsAC(v === "" ? null : v === "yes");
            }}
            className="mt-1 w-full border rounded px-2 py-1"
          >
            <option value="">Either</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
        </div>

        {/* Washroom */}
        <div>
          <label className="block font-medium">Require Attached Washroom?</label>
          <select
            value={needsWash === null ? "" : needsWash ? "yes" : "no"}
            onChange={(e) => {
              const v = e.target.value;
              setNeedsWash(v === "" ? null : v === "yes");
            }}
            className="mt-1 w-full border rounded px-2 py-1"
          >
            <option value="">Either</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
        </div>

        {/* Buttons */}
        <div className="flex space-x-4">
          <button
            onClick={handleSearch}
            className="flex-1 bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700"
          >
            Search
          </button>
          <button
            onClick={handleAllocate}
            disabled={results.length === 0}
            className="flex-1 bg-green-600 text-white py-2 rounded hover:bg-green-700 disabled:opacity-50"
          >
            Allocate
          </button>
        </div>

        {/* Result message */}
        {msg && <p className="mt-2 font-medium">{msg}</p>}

        {/* Table of search results */}
        {results.length > 0 && (
          <div className="overflow-x-auto mt-4">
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
                {results.map((r) => (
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
          </div>
        )}
      </div>
    </section>
  );
};