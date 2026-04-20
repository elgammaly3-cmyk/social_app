import axiosInstance from "./axiosInstance";

export const fetchAllLikes = async (postId) => {
  return axiosInstance.get(`/posts/${postId}/likes`, {
    params: { page: 1, limit: 20 },
  });
};
