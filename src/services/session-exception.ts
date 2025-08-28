import { getData, createData, updateData, deleteData } from "./api";

export interface SessionException {
  id: number; 
  userProfile: string;   
  date: string;           
  allowedBy: string;      
  reason: string;         
  status: "resolved" | "unresolved" | "in progress" | string; 
}


export const getSessionExceptions = () => {
  return getData<SessionException[]>("/session-exceptions");
};

export const getSessionExceptionById = (id: number) => {
  return getData<SessionException>(`/session-exceptions/${id}`);
};

export const createSessionException = (exception: Omit<SessionException, "id">) => {
  return createData<SessionException>("/session-exceptions", exception);
};

export const updateSessionException = (id: number, exception: Partial<SessionException>) => {
  return updateData<SessionException>(`/session-exceptions/${id}`, exception);
};

export const deleteSessionException = (id: number) => {
  return deleteData<SessionException>(`/session-exceptions/${id}`);
};
