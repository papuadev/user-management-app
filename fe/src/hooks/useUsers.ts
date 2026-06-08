import { useEffect, useState } from "react";

import {
  createUser,
  deleteUser,
  getUsers,
  updateUser,
} from "../services/user.service";

import type { AddUser, User } from "../types/user.type";

export const useUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);

      const data = await getUsers();

      setUsers(data);
    } catch (error) {
      console.error("Failed to fetch users", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateUser = async (data: AddUser) => {
    try {
      setLoading(true);

      const newUser = await createUser(data);

      setUsers((prev) => [newUser, ...prev]);
    } catch (error) {
      console.error("Failed to create user", error);
    } finally {
      setLoading(false);
    }
  };

  const handleEditUser = (user: User) => {
    setSelectedUser(user);
  };

  const handleUpdateUser = async (data: AddUser) => {
    if (!selectedUser) return;

    try {
      setLoading(true);

      const updatedUser = await updateUser(selectedUser.id, data);

      setUsers((prev) =>
        prev.map((user) => (user.id === updatedUser.id ? updatedUser : user)),
      );

      setSelectedUser(null);
    } catch (error) {
      console.error("Failed to update user", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (id: number) => {
    try {
      setLoading(true);

      await deleteUser(id);

      setUsers((prev) => prev.filter((user) => user.id !== id));
    } catch (error) {
      console.error("Failed to delete user", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    users,
    loading,
    selectedUser,

    handleCreateUser,
    handleEditUser,
    handleUpdateUser,
    handleDeleteUser,
  };
};
