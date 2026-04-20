import axiosInstance from "./axiosInstance";

export const fetchNotifications = () => {
  return axiosInstance.get("/notifications", {
    params: { unread: false, page: 1, limit: 10 },
  });
};
