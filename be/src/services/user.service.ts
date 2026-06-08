import { th } from "zod/locales";
import { prisma } from "../config/prisma";

export const getAllUsersService = async () => {
  const users = await prisma.user.findMany({
    orderBy: {
      id: "desc",
    },
  });
  return {
    message: "Get all users successful",
    success: true,
    data: users,
  };
};

export const getUserByIdService = async (id: number) => {
  const result = await prisma.user.findUnique({
    where: {
      id,
    },
  });
  return {
    message: "Get user by ID successful",
    success: true,
    data: result,
  };
};
export const createUserService = async (name: string, email: string) => {
  const checkEmail = await prisma.user.findUnique({
    where: { email },
  });

  if (checkEmail) {
    return { success: false, message: "Email already exists" };
  }

  const user = await prisma.user.create({
    data: {
      name,
      email,
    },
  });

  return {
    message: "Create user successful",
    success: true,
    data: user,
  };
};

export const updateUserService = async (
  id: number,
  name: string,
  email: string,
) => {
  const checkId = await prisma.user.findUnique({
    where: { id },
  });

  if (!checkId) {
    throw new Error("User not found");
  }

  const checkEmail = await prisma.user.findUnique({
    where: { email },
  });

  if (checkEmail) {
    throw new Error("Email already exists");
  }

  const user = await prisma.user.update({
    where: {
      id,
    },
    data: {
      name,
      email,
    },
  });
  return {
    message: "Update user successful",
    success: true,
    data: user,
  };
};

export const deleteUserService = async (id: number) => {
  const checkId = await prisma.user.findUnique({
    where: { id },
  });
  if (!checkId) {
    throw new Error("User not found");
  }
  await prisma.user.delete({
    where: { id },
  });
  return {
    message: "Delete user successful",
    success: true,
  };
};
