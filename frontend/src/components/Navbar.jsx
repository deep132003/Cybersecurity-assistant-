export default function Navbar({ setActiveTool }) {
  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center shadow-md">
      <h1 className="text-xl font-bold">Cybersecurity Assistant</h1>
      <div className="space-x-4">
        <button onClick={() => setActiveTool("dashboard")} className="hover:underline">
          Dashboard
        </button>
        <button onClick={() => setActiveTool("password")} className="hover:underline">
          Password Checker
        </button>
        <button onClick={() => setActiveTool("encrypt")} className="hover:underline">
          Encrypt/Decrypt
        </button>
      </div>
    </nav>
  );
}
