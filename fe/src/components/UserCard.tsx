import type { User } from "../types/user.type";

type Props = {
  user: User;
  onDelete: (id: number) => void;
  onEdit: (user: User) => void;
};

function UserCard({ user, onDelete, onEdit }: Props) {
  return (
    <div className="flex items-center justify-between border-b border-gray-100 py-4">
      <div className="flex flex-col items-start">
        <h2 className="text-sm font-semibold text-gray-900">{user.name}</h2>
        <p className="mt-1 text-sm text-gray-500">{user.email}</p>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => onEdit(user)}
          className="rounded-full border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(user.id)}
          className="rounded-full border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default UserCard;
