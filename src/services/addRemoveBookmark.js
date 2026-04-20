import axiosInstance from "./axiosInstance";

export const toggleBookmark = async (postId) => {
  return axiosInstance.put(`/posts/${postId}/bookmark`, {});
};
