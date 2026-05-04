import { useAuthStore } from "../store/authStore";
import { toast } from "sonner";

export default function Settings() {
  const user = useAuthStore((s) => s.user);

  const handleSave = () => toast.success("Settings saved!");

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Settings</h2>
        <p className="text-sm text-gray-500 mt-1 font-medium">
          Manage your preferences
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-7 max-w-md space-y-5">
        <h3 className="text-lg font-bold text-gray-900">Account</h3>

        {user && (
          <div className="flex items-center gap-4 py-4 border-b border-gray-200">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-400 to-indigo-600 text-white text-base font-bold flex items-center justify-center shadow-md shadow-indigo-500/30">
              {user.name?.charAt(0)}
            </div>
            <div>
              <p className="text-sm font-bold text-gray-900">{user.name}</p>
              <p className="text-xs text-gray-500 mt-0.5">
                {user.email} · {user.role}
              </p>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between py-4 border-b border-gray-200">
          <div>
            <p className="text-sm font-bold text-gray-900">Notifications</p>
            <p className="text-xs text-gray-500 mt-1">Email & push alerts</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer group">
            <input type="checkbox" className="sr-only peer" defaultChecked />
            <div className="w-11 h-7 bg-gray-300 rounded-full peer peer-checked:bg-gradient-to-r peer-checked:from-indigo-500 peer-checked:to-indigo-600 transition-all after:content-[''] after:absolute after:top-[3px] after:left-[3px] after:w-6 after:h-6 after:bg-white after:rounded-full after:transition-all after:shadow-sm peer-checked:after:translate-x-4 group-hover:shadow-sm"></div>
          </label>
        </div>

        <div className="flex items-center justify-between py-4">
          <div>
            <p className="text-sm font-bold text-gray-900">Language</p>
            <p className="text-xs text-gray-500 mt-1">Display language</p>
          </div>
          <select className="text-sm font-medium text-gray-700 bg-gray-50 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 hover:shadow-sm shadow-sm">
            <option>English</option>
            <option>Tamil</option>
            <option>Hindi</option>
          </select>
        </div>

        <button
          onClick={handleSave}
          className="w-full py-3 rounded-lg bg-gradient-to-r from-indigo-500 to-indigo-600 text-white text-sm font-bold hover:from-indigo-600 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
}
