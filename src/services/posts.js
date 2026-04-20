import axiosInstance from "./axiosInstance";

export const fetchPosts = (page = 1) => {
  return axiosInstance
    .get("/posts", {
      params: { page, limit: 20 },
    })
    .then((response) => response)
    .catch((error) => {
      throw error.response?.data || { error: "Server error" };
    });
};
