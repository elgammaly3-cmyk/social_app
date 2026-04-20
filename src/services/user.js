import axiosInstance from "./axiosInstance";

// Fetch user profile data
export const fetchUserData = () => {
  return axiosInstance
    .get("/users/profile-data")
    .then((response) => response.data)
    .catch((error) => {
      throw error.response?.data || { error: "Server error" };
    });
};
