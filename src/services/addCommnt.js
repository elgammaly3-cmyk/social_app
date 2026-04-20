import axiosInstance from "./axiosInstance";

export const addComment = async (postId, formData) => {
  return axiosInstance.post(`/posts/${postId}/comments`, formData);
};
