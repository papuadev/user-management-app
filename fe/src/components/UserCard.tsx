import type { User } from "../types/user.type";

type Props = {
  user: User;
  onDelete: (id: number) => void;
  onEdit: (user: User) => void;
};

function UserCard({ user, onDelete, onEdit }: Props) {
  return (
    <div className="border rounded-lg p-4">
      <h2 className="font-semibold">{user.name}</h2>

      <p className="text-gray-600">{user.email}</p>
      <button onClick={() => onEdit(user)} className="px-3 py-1 border rounded">
        Edit
      </button>
      <button
        onClick={() => onDelete(user.id)}
        className="px-3 py-1 border rounded"
      >
        Delete
      </button>
    </div>
  );
}

export default UserCard;
