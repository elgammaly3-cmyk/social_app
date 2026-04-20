import axiosInstance from "./axiosInstance";

export const AddPost = (postData) => {
  return axiosInstance.post("/posts", postData);
};
