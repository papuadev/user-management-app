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
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="mb-8 text-2xl font-bold text-gray-900">User Management</h1>

      <div className="grid gap-8 md:grid-cols-[320px_1fr]">
        {/* Form */}
        <div>
          <UserForm
            initialData={selectedUser}
            onSubmit={selectedUser ? handleUpdateUser : handleCreateUser}
          />
        </div>

        {/* User List */}
        <div>
          {users.length === 0 ? (
            <p className="text-gray-500">No users found.</p>
          ) : (
            <div>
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
      </div>
    </div>
  );
}

export default UserPage;
