import { getData, createData, updateData, deleteData } from "./api";

export interface User {
  id: number;
  name: string;
  email: string;
  rfidCardNumber: string;
  phoneNumber: string;
  gender: "MALE" | "FEMALE";
  accountStatus: "ACTIVATED" | "DEACTIVATED";
  joinDate: string;
 
}

export const getUsers = () => {
  return getData<User[]>("/users");
};

export const getUserById = (id: number) => {
  return getData<User>(`/users/${id}`);
};

export const createUser = (user: Omit<User, "id">) => {
  return createData<User>("/users", user);
};

export const updateUser = (id: number, user: Partial<User>) => {
  return updateData<User>(`/users/${id}`, user);
};

export const deleteUser = (id: number) => {
  return deleteData<User>(`/users/${id}`);
};
