import axiosInstance from "./axiosInstance";

export const getFollowSuggestions = async () => {
  return axiosInstance.get("/users/suggestions", { params: { limit: 10 } });
};
