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
  plan: { name: string; months: number }; 
  userStatus: string;
  paymentStatus?: string;
  paymentMethod?: string;
}

export const getUserOptions = () => getData<UserOption[]>("/users");
export const getPlans = () => getData<Plan[]>("/plans");
export const getMembers = () => getData<Member[]>("/members");
export const getMemberById = (id: number) => getData<Member>(`/members/${id}`);
export const createMember = (member: Omit<Member, "id">) => createData<Member>("/members", member);
export const updateMember = (id: number, member: Partial<Member>) => updateData<Member>(`/members/${id}`, member);
export const deleteMember = (id: number) => deleteData<Member>(`/members/${id}`);
