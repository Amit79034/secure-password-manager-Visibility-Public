function PasswordStrength({ password }) {
  let score = 0;

  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  let label = "Weak";
  let color = "bg-red-500";
  let width = "33%";

  if (score >= 3) {
    label = "Medium";
    color = "bg-yellow-500";
    width = "66%";
  }

  if (score >= 5) {
    label = "Strong";
    color = "bg-green-500";
    width = "100%";
  }

  if (password.length === 0) {
    width = "0%";
    label = "";
  }

  return (
    <div className="space-y-2">
      <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
        <div
          className={`${color} h-full transition-all duration-300`}
          style={{ width }}
        ></div>
      </div>

      {label && (
        <p className="text-sm text-slate-300">
          Password Strength: <span className="font-semibold">{label}</span>
        </p>
      )}
    </div>
  );
}

export default PasswordStrength;