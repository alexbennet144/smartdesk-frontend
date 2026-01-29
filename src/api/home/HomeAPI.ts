import httpClient from "../httpClient";

export const getHomeData = async () => {
  const response = await httpClient.get("/api/hello/admin");
  return response.data;
};
