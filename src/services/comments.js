import axiosInstance from "./axiosInstance";

export const fetchComments = async (postId) => {
  return axiosInstance.get(`/posts/${postId}/comments`, {
    params: { page: 1, limit: 10 },
  });
};
