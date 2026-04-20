import axiosInstance from "./axiosInstance";

export const deletePost = (postId) => {
  return axiosInstance.delete(`/posts/${postId}`);
};
