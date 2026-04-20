import axiosInstance from "./axiosInstance";

export const getBookmarks = async () => {
  return axiosInstance.get("/users/bookmarks");
};
