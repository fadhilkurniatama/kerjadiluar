import {api} from "../../config/api/apiConfig";
import { TSimulationHistoryResponse, TSimulationResponse } from "../../types/drillSimulasi";

export const SimulationService = async (): Promise<TSimulationResponse> => {
  const { data } = await api.get("/meeting");
  return data;
};

export const HistoryService = async (): Promise<TSimulationHistoryResponse> => {
  const { data } = await api.get("/meeting/student/history");
  return data;
};
