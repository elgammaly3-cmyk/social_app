import axiosInstance from "./axiosInstance";

export const uploadProfilePhoto = async (file) => {
  const formData = new FormData();
  formData.append("photo", file);

  return axiosInstance.put("/users/upload-photo", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
      token: localStorage.getItem("userToken"),
    },
  });
};
