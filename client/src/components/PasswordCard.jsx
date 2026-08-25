import { useState } from "react";
import {
  Eye,
  EyeOff,
  Copy,
  Pencil,
  Trash2,
  Globe,
} from "lucide-react";
import { FaGithub, FaGoogle, FaLinkedin } from "react-icons/fa";

function PasswordCard({
  account,
  username,
  password,
  onEdit,
  onDelete,
}) {
  const [showPassword, setShowPassword] = useState(false);

  const copyPassword = async () => {
    try {
      await navigator.clipboard.writeText(password);
      alert("Password copied!");
    } catch (error) {
      console.error("Copy failed:", error);
    }
  };

  const getIcon = () => {
    switch (account.toLowerCase()) {
      case "github":
        return <FaGithub className="text-white text-2xl" />;

      case "gmail":
        return <FaGoogle className="text-red-400 text-2xl" />;

      case "linkedin":
        return <FaLinkedin className="text-blue-400 text-2xl" />;

      default:
        return <Globe className="text-red-400" size={24} />;
    }
  };

  return (
    <div className="group bg-zinc-900/95 backdrop-blur-lg border border-red-900 rounded-2xl p-5 shadow-[0_0_18px_rgba(220,38,38,0.12)] hover:shadow-[0_0_35px_rgba(220,38,38,0.35)] hover:border-red-500 hover:-translate-y-1 transition-all duration-300">

      <div className="flex justify-between items-start">

        {/* Left Section */}
        <div className="flex items-center gap-4">

          <div className="w-12 h-12 rounded-xl bg-red-600/20 border border-red-500 flex items-center justify-center">
            {getIcon()}
          </div>

          <div>
            <h3 className="text-xl font-semibold text-white">
              {account}
            </h3>

            <p className="text-zinc-400 text-sm">
              {username}
            </p>
          </div>

        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">

          <button
            onClick={() => setShowPassword(!showPassword)}
            className="p-2 rounded-lg hover:bg-zinc-800 transition"
            title={showPassword ? "Hide Password" : "Show Password"}
          >
            {showPassword ? (
              <EyeOff size={18} className="text-red-400" />
            ) : (
              <Eye size={18} className="text-zinc-300" />
            )}
          </button>

          <button
            onClick={copyPassword}
            className="p-2 rounded-lg hover:bg-zinc-800 transition"
            title="Copy Password"
          >
            <Copy size={18} className="text-zinc-300 hover:text-red-400" />
          </button>

          <button
            onClick={onEdit}
            className="p-2 rounded-lg hover:bg-zinc-800 transition"
            title="Edit Password"
          >
            <Pencil size={18} className="text-yellow-400" />
          </button>

          <button
            onClick={onDelete}
            className="p-2 rounded-lg hover:bg-red-600 transition"
            title="Delete Password"
          >
            <Trash2 size={18} className="text-white" />
          </button>

        </div>

      </div>

      {/* Password Box */}
      <div className="mt-5 bg-black border border-red-950 rounded-xl px-4 py-3">

        <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">
          Password
        </p>

        <div className="font-mono text-red-300 text-lg tracking-wider break-all">
          {showPassword ? password : "••••••••••••"}
        </div>

      </div>

    </div>
  );
}

export default PasswordCard;