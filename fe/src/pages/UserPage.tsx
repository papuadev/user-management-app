import UserCard from "../components/UserCard";
import UserForm from "../components/UserForm";

import { useUsers } from "../hooks/useUsers";

function UserPage() {
  const {
    users,
    loading,
    selectedUser,

    handleCreateUser,
    handleEditUser,
    handleUpdateUser,
    handleDeleteUser,
  } = useUsers();

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">User List</h1>

      <UserForm
        initialData={selectedUser}
        onSubmit={selectedUser ? handleUpdateUser : handleCreateUser}
      />

      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        <div className="space-y-4">
          {users.map((user) => (
            <UserCard
              key={user.id}
              user={user}
              onDelete={handleDeleteUser}
              onEdit={handleEditUser}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default UserPage;
