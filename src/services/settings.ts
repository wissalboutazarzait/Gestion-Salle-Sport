import axios from "axios";
import api from './api';

export interface OpeningHourDTO {
  day: number;        
  open: string;
  close: string;
  enabled: boolean;
  gender: string;
}

// Récupérer tous les jours
export async function getBusinessHours(): Promise<OpeningHourDTO[]> {
  const response = await api.get("/days");
  return response.data;
}

// Mettre à jour un jour précis
export async function updateBusinessHour(dayId: number, data: OpeningHourDTO): Promise<void> {
  await api.put(`/days/${dayId}`, data);
}
