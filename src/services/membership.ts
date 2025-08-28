import { getData, createData, updateData, deleteData } from "./api";

export interface UserOption {
  id: number;
  name: string;
  email: string;
}

export interface Plan {
  id: number;
  name: string;
  months: number;
  monthlyPrice: number;
  discount: number;
  ADDEDAYS: number;
}

export interface Member {
  id: number;
  userId: number;
  userName: string;
  email: string;
  startDate: string;
  expiryDate: string;
  amountToPay: number;
  paidAmount: number;
  plan: Plan;
  planName: string;
  userStatus: string;
  paymentStatus?: string;
  paymentMethod?: string;
}

export const getUserOptions = () => {
  return getData<UserOption[]>("/users");
};

export const getPlans = () => {
  return getData<Plan[]>("/plans");
};

export const getMembers = () => {
  return getData<Member[]>("/members");
};

export const getMemberById = (id: number) => {
  return getData<Member>(`/members/${id}`);
};

export const createMember = (member: Omit<Member, "id">) => {
  return createData<Member>("/members", member);
};

export const updateMember = (id: number, member: Partial<Member>) => {
  return updateData<Member>(`/members/${id}`, member);
};

export const deleteMember = (id: number) => {
  return deleteData<Member>(`/members/${id}`);
};
