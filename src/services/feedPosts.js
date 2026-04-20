import axiosInstance from "./axiosInstance";

export const fetchFeedPosts = (page = 1) => {
  return axiosInstance
    .get(`/posts/feed?only=following&limit=10&page=${page}`)
    .then((response) => response)
    .catch((error) => {
      console.error("API Error Detail:", error.response?.data || error.message);
      throw error;
    });
};
