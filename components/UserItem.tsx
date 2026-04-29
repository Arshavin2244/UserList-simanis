import { User } from "lucide-react";

export default function UserItem({ name, id, role }: any) {
  return (
    <div className="flex items-center justify-between bg-gray-800 p-2 rounded-lg">
      <div className="flex items-center gap-2">
        <User size={18} />
        <div>
          <p className="text-sm">{name}</p>
          <p className="text-xs text-gray-400">#{id}</p>
        </div>
      </div>

      {role && (
        <span className="text-xs bg-gray-700 px-2 py-1 rounded">
          {role}
        </span>
      )}
    </div>
  );
}