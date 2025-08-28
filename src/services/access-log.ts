import { getData, createData, updateData, deleteData } from "./api";

export interface AccessLog {
  id: number; 
  userProfile: string;       
  checkInDate: string;       
  checkOutDate: string;      
  realTimeSpent: string;     
  sessionDuration: string;   
  accessStatus: "granted" | "denied" | string; 
}

export const getAccessLogs = () => {
  return getData<AccessLog[]>("/access-logs");
};

export const getAccessLogById = (id: number) => {
  return getData<AccessLog>(`/access-logs/${id}`);
};

export const createAccessLog = (log: Omit<AccessLog, "id">) => {
  return createData<AccessLog>("/access-logs", log);
};

export const updateAccessLog = (id: number, log: Partial<AccessLog>) => {
  return updateData<AccessLog>(`/access-logs/${id}`, log);
};

export const deleteAccessLog = (id: number) => {
  return deleteData<AccessLog>(`/access-logs/${id}`);
};
