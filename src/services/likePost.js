import axiosInstance from "./axiosInstance";

export const likePost = (postId) => {
  return axiosInstance.put(`/posts/${postId}/like`, {});
};
