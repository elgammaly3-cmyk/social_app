import axiosInstance from "./axiosInstance";

export const updatePost = (postId, formData) => {
  return axiosInstance.put(`/posts/${postId}`, formData);
};
