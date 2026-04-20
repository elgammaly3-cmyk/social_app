import axiosInstance from "./axiosInstance";

export const getPostDetails = (id) => {
  return axiosInstance.get(`/posts/${id}`);
};
