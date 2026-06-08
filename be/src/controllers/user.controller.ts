import type { Request, Response } from "express";
import { prisma } from "../config/prisma";
import { userSchema } from "../validators/user.validation";
import { handleValidationError } from "../utils/validation";
import {
  createUserService,
  deleteUserService,
  getAllUsersService,
  getUserByIdService,
  updateUserService,
} from "../services/user.service";
import e from "express";

export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const result = await getAllUsersService();
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json("Internal Server Error");
  }
};

export const getUserById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await getUserByIdService(Number(id));
    if (!result) {
      return res.status(400).json("User not found");
    }
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json("Internal Server Error");
  }
};

export const createUser = async (req: Request, res: Response) => {
  try {
    const parsedData = userSchema.safeParse(req.body);
    if (!parsedData.success) {
      return handleValidationError(res, parsedData.error);
    }

    const { name, email } = parsedData.data;

    const result = await createUserService(name, email);

    res.status(201).json(result);
  } catch (error) {
    res.status(500).json("Internal Server Error");
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const parsedData = userSchema.safeParse(req.body);
    if (!parsedData.success) {
      return handleValidationError(res, parsedData.error);
    }

    const { id } = req.params;
    const { name, email } = parsedData.data;

    const result = await updateUserService(Number(id), name, email);

    res.status(200).json(result);
  } catch (error: any) {
    if (error instanceof Error && error.message === "User not found") {
      return res
        .status(404)
        .json({ message: "User not found", success: false });
    }
    if (error instanceof Error && error.message === "Email already exists") {
      return res
        .status(400)
        .json({ message: "Email already exists", success: false });
    }

    res
      .status(500)
      .json({ message: "Internal Server Error", error: error.message });
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await deleteUserService(Number(id));

    res.status(200).json(result);
  } catch (error: any) {
    if (error instanceof Error && error.message === "User not found") {
      return res
        .status(404)
        .json({ message: "User not found", success: false });
    }
    res
      .status(500)
      .json({ message: "Internal Server Error", error: error.message });
  }
};
