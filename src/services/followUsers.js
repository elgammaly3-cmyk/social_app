import axiosInstance from "./axiosInstance";

export const toggleFollow = (userId) => {
  return axiosInstance.put(`/users/${userId}/follow`, {});
};
