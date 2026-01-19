import { RoomsProvider } from "./context/RoomsContext";
import { AddRoomForm } from "./components/AddRoomForm";
import { RoomList } from "./components/RoomList";
import { SearchAllocate } from "./components/SearchAllocate";

function App() {
  return (
    <RoomsProvider>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
        <header className="text-center mb-8">
          <h1 className="text-black font-bold">Hostel Room Manager</h1>
        </header>

        <main className="max-w-4xl mx-auto space-y-12">
          <AddRoomForm />
          <RoomList />
          <SearchAllocate />
        </main>

        <footer className="mt-12 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Hostel Room Manager
        </footer>
      </div>
    </RoomsProvider>
  );
}

export default App;
