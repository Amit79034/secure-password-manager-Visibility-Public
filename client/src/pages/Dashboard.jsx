import {
  Shield,
  Search,
  Plus,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PasswordCard from "../components/PasswordCard";
import AddPasswordModal from "../components/AddPasswordModal";

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [passwords, setPasswords] = useState([]);
  const [editingPassword, setEditingPassword] = useState(null);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  // Fetch passwords
  const fetchPasswords = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/passwords", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (response.ok) {
        setPasswords(data);
      } else {
        console.error(data.message);
      }
    } catch (error) {
      console.error("Error fetching passwords:", error);
    }
  };

  // Add password
  const addPassword = async (newPassword) => {
    try {
      const response = await fetch("http://localhost:5000/api/passwords", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newPassword),
      });

      const data = await response.json();

      if (response.ok) {
        setIsModalOpen(false);
        fetchPasswords();
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error("Error saving password:", error);
    }
  };

  // Update password
  const updatePassword = async (updatedPassword) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/passwords/${editingPassword._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(updatedPassword),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setEditingPassword(null);
        setIsModalOpen(false);
        fetchPasswords();
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error("Update Error:", error);
    }
  };

  // Delete password
  const deletePassword = async (id) => {
    if (!window.confirm("Delete this password?")) return;

    try {
      const response = await fetch(
        `http://localhost:5000/api/passwords/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        fetchPasswords();
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error("Delete Error:", error);
    }
  };

  // Load passwords on page load
  useEffect(() => {
    if (!token) {
      navigate("/");
      return;
    }

    fetchPasswords();
  }, []);

  return (
    <div className="min-h-screen bg-black text-white flex relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute w-[500px] h-[500px] bg-red-700/10 blur-[140px] rounded-full -top-40 -left-40"></div>
      <div className="absolute w-[400px] h-[400px] bg-red-600/10 blur-[120px] rounded-full bottom-0 right-0"></div>

      {/* Sidebar */}
      <aside
        className={`fixed md:static inset-y-0 left-0 z-40 w-64 bg-zinc-900/95 backdrop-blur-lg border-r border-red-900 p-6 flex flex-col transform transition-transform duration-300 ${
          sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="flex items-center gap-3 mb-10">
          <Shield className="text-red-500" size={34} />
          <h2 className="text-xl font-bold">Password Vault</h2>
        </div>

        <nav className="flex flex-col gap-4">
          <button
            onClick={() => {
              setEditingPassword(null);
              setIsModalOpen(true);
            }}
            className="flex items-center gap-3 bg-red-600 hover:bg-red-500 rounded-xl px-4 py-3 shadow-[0_0_20px_rgba(220,38,38,0.35)] transition-all duration-300 hover:scale-[1.02]"
          >
            <Plus size={20} />
            Add Password
          </button>

          <button className="flex items-center gap-3 hover:bg-zinc-800 rounded-xl px-4 py-3 transition">
            <Shield size={20} className="text-red-400" />
            My Vault
          </button>
        </nav>

        <div className="mt-auto space-y-4">
          <div className="bg-zinc-800/70 border border-red-900 rounded-2xl p-4 backdrop-blur-lg">

            <div className="flex items-center gap-3">

              <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center text-lg font-bold shadow-[0_0_20px_rgba(220,38,38,0.4)]">
                {user?.name?.charAt(0).toUpperCase() || "U"}
              </div>

              <div>
                <h3 className="font-semibold">
                  {user?.name || "Vault Owner"}
                </h3>

                <p className="text-xs text-zinc-400 truncate">
                  {user?.email || "No Email"}
                </p>

              </div>

            </div>

            <div className="mt-3 text-xs text-zinc-500">
              Security Level:{" "}
              <span className="text-green-400">Protected</span>
            </div>

          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 border border-red-900 hover:bg-red-600 rounded-xl px-4 py-3 transition-all duration-300"
          >
            <LogOut size={20} />
            Logout
          </button>

        </div>

      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 relative z-10">

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden p-2 rounded-lg bg-zinc-900 border border-red-900 hover:bg-zinc-800"
          >
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <h1 className="text-3xl font-bold">
            My Password Vault
          </h1>

          <div className="relative w-full sm:w-80">

            <Search
              className="absolute left-3 top-3 text-red-400"
              size={20}
            />

            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search passwords..."
              className="w-full bg-zinc-900 border border-red-900 rounded-xl pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
            />

          </div>

        </div>

        {/* Password Cards */}
        <div className="mt-8 grid gap-5">

          {passwords
            .filter(
              (item) =>
                item.account
                  .toLowerCase()
                  .includes(searchTerm.toLowerCase()) ||
                item.username
                  .toLowerCase()
                  .includes(searchTerm.toLowerCase())
            )
            .map((item) => (
              <PasswordCard
                key={item._id}
                account={item.account}
                username={item.username}
                password={item.password}
                onEdit={() => {
                  setEditingPassword(item);
                  setIsModalOpen(true);
                }}
                onDelete={() => deletePassword(item._id)}
              />
            ))}

          {passwords.length === 0 && (
            <div className="text-center text-zinc-500 mt-12">
              <Shield
                className="mx-auto mb-3 text-red-500"
                size={40}
              />
              <p>No passwords saved yet.</p>
              <p className="text-sm mt-2">
                Click "Add Password" to create your first secure entry.
              </p>
            </div>
          )}

        </div>

      </main>

      {/* Add / Edit Password Modal */}
      <AddPasswordModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingPassword(null);
        }}
        editingPassword={editingPassword}
        onAdd={editingPassword ? updatePassword : addPassword}
      />

    </div>
  );
}

export default Dashboard;