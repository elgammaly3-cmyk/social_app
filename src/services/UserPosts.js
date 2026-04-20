import axiosInstance from "./axiosInstance";

export const getUserPosts = (userId, limit = 2) => {
  return axiosInstance
    .get(`/users/${userId}/posts`, { params: { limit } })
    .then((response) => response.data)
    .catch((error) => {
      console.error("API Error Detail:", error.response?.data || error.message);
      throw error;
    });
};
