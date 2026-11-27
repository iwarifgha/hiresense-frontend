import api from "../core/api/httpClient";

 
interface ResumeAccessResponse {
  url: string;
  expires_in: number;
}

export const getResumeAccessUrl = async (
  resumeId: string
): Promise<ResumeAccessResponse> => {
  const response = await api.get<ResumeAccessResponse>(
    `/resumes/${resumeId}/access`
  );

  return response.data;
};
