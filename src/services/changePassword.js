import axiosInstance from "./axiosInstance";

export function changePassword(data) {
  return axiosInstance
    .patch("/users/change-password", {
      password: data.password,
      newPassword: data.newPassword,
    })
    .then((response) => response.data)
    .catch((error) => {
      console.log("Detailed API Error:", error.response?.data);
      throw error.response?.data || { message: "Server error" };
    });
}
