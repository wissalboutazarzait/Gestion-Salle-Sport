import axios from "axios";
import api from './api';

export interface OpeningHourDTO {
  day: number;        
  open: string;
  close: string;
  enabled: boolean;
  gender: string;
}

export async function getBusinessHours(): Promise<OpeningHourDTO[]> {
  const response = await api.get("/days");
  return response.data;
}

export async function updateBusinessHour(dayId: number, data: OpeningHourDTO): Promise<void> {
  await api.put(`/days/${dayId}`, data);
}
