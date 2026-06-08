import api from "./api";
import type { AddUser, User } from "../types/user.type";

export const getUsers = async () => {
  const response = await api.get("/users");
  return response.data.data;
};

export const getUserById = async (id: number) => {
  const response = await api.get(`/users/${id}`);
  return response.data.data;
};

export const createUser = async (data: AddUser) => {
  const response = await api.post("/users", data);
  return response.data.data;
};

export const updateUser = async (id: number, data: AddUser) => {
  const response = await api.put(`/users/${id}`, data);
  return response.data.data;
};

export const deleteUser = async (id: number) => {
  const response = await api.delete(`/users/${id}`);
  return response.data.data;
};
