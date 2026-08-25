import { useState, useEffect } from "react";
import { X } from "lucide-react";

function AddPasswordModal({
  isOpen,
  onClose,
  onAdd,
  editingPassword,
}) {
  const [account, setAccount] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (editingPassword) {
      setAccount(editingPassword.account);
      setUsername(editingPassword.username);
      setPassword(editingPassword.password);
    } else {
      setAccount("");
      setUsername("");
      setPassword("");
    }
  }, [editingPassword, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!account || !username || !password) {
      alert("Please fill all fields.");
      return;
    }

    onAdd({
      account,
      username,
      password,
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-zinc-900 border border-red-900 rounded-2xl p-6 shadow-[0_0_35px_rgba(220,38,38,0.35)]">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">

          <h2 className="text-2xl font-bold text-white">
            {editingPassword ? "Edit Password" : "Add Password"}
          </h2>

          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-zinc-800"
          >
            <X className="text-zinc-400" size={22} />
          </button>

        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            placeholder="Website / Account"
            value={account}
            onChange={(e) => setAccount(e.target.value)}
            className="w-full bg-black border border-red-900 rounded-xl px-4 py-3 text-white outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500"
          />

          <input
            type="text"
            placeholder="Username / Email"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full bg-black border border-red-900 rounded-xl px-4 py-3 text-white outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500"
          />

          <input
            type="text"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-black border border-red-900 rounded-xl px-4 py-3 text-white outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500"
          />

          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-500 rounded-xl py-3 font-semibold text-white transition-all duration-300 hover:scale-[1.02]"
          >
            {editingPassword ? "Update Password" : "Save Password"}
          </button>

        </form>

      </div>

    </div>
  );
}

export default AddPasswordModal;