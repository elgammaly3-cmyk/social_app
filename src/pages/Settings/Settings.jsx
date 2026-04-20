import React, { useState } from "react";
import { IoMdSettings } from "react-icons/io";
import {
  FaShieldAlt,
  FaBell,
  FaLock,
  FaPalette,
  FaInfoCircle,
  FaKey,
  FaCheck,
  FaSpinner,
  FaEyeSlash,
  FaEye,
} from "react-icons/fa";
import { Form, Input, Button } from "@heroui/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as zod from "zod";
import { changePassword } from "../../services/changePassword";
import { toast } from "react-toastify";

const passwordSchema = zod
  .object({
    password: zod.string().nonempty("*Current password is required"),
    newPassword: zod
      .string()
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        "*Weak password",
      ),
    rePassword: zod.string().nonempty("*Please confirm password"),
  })
  .refine((data) => data.newPassword === data.rePassword, {
    message: "*Passwords do not match",
    path: ["rePassword"],
  });

export default function Settings() {
  const [isLoading, setIsLoading] = useState(false);

  const [visibleFields, setVisibleFields] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const toggleVisibility = (field) => {
    setVisibleFields((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const {
    handleSubmit,
    register,
    reset,
    formState: { errors, isValid },
  } = useForm({
    resolver: zodResolver(passwordSchema),
    mode: "all",
  });

  const onSubmit = (data) => {
    setIsLoading(true);
    changePassword(data)
      .then((res) => {
        console.log(res);

        if (res.success === true) {
          if (res.token) {
            localStorage.setItem("userToken", res.data.token);
          }
          toast.success("Password Updated Successfully", {
            position: "top-right",
            autoClose: 3000,
            theme: "colored",
          });

          reset();
        }
      })
      .catch((err) => {
        toast.error(err.message || "Update Failed", {
          theme: "colored",
        });
      })
      .finally(() => setIsLoading(false));
  };

  const renderEyeButton = (field) => (
    <button type="button" onClick={() => toggleVisibility(field)}>
      {visibleFields[field] ? (
        <FaEye className="text-slate-400" />
      ) : (
        <FaEyeSlash className="text-slate-400" />
      )}
    </button>
  );

  return (
    <>
      {/* Header Section */}
      <div className="lg:col-span-2">
        <div className="w-full bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm border border-gray-100 mb-4 sm:mb-6 p-4 sm:p-6 flex flex-col justify-center items-start">
          <div className="flex flex-row mb-1.5 sm:mb-2 items-center">
            <IoMdSettings className="text-[#99A1AF] text-2xl sm:text-3xl" />
            <h1 className="font-bold text-xl sm:text-2xl text-[#1e2939] ms-2">
              Settings
            </h1>
          </div>
          <p className="text-sm sm:text-base font-normal text-[#6a7282]">
            Manage your account settings and preferences
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl sm:rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row">
        {/* Sidebar Navigation */}
        <div className="w-full md:w-1/3 border-b md:border-b-0 md:border-r border-gray-100 p-4 sm:p-6 space-y-1 sm:space-y-2">
          <div className="flex items-center gap-3 p-3 sm:p-4 bg-linear-to-r from-blue-500 to-cyan-400 text-white rounded-xl sm:rounded-2xl shadow-md cursor-pointer">
            <FaShieldAlt />
            <span className="font-medium text-sm sm:text-base">Security</span>
          </div>

          {[
            { name: "Notifications", icon: <FaBell /> },
            { name: "Privacy", icon: <FaLock /> },
            { name: "Appearance", icon: <FaPalette /> },
            { name: "About", icon: <FaInfoCircle /> },
          ].map((item) => (
            <div
              key={item.name}
              className="flex items-center p-3 sm:p-4 text-slate-500 hover:bg-gray-50 rounded-xl sm:rounded-2xl transition-all cursor-not-allowed group"
            >
              {/* Left Content */}
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <span className="shrink-0 text-lg">{item.icon}</span>

                <span className="font-medium text-sm sm:text-base truncate">
                  {item.name}
                </span>
              </div>

              {/* Badge */}
              <span className="ml-3 text-[10px] sm:text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full font-semibold shrink-0 whitespace-nowrap">
                Soon
              </span>
            </div>
          ))}
        </div>

        {/* Change Password Form Section */}
        <div className="w-full md:w-2/3 p-4 sm:p-6 md:p-8">
          <div className="flex items-center gap-3 mb-1.5 sm:mb-2">
            <FaKey className="text-blue-500 text-lg sm:text-xl -rotate-90" />
            <h2 className="text-lg sm:text-xl font-bold text-slate-800">
              Change Password
            </h2>
          </div>
          <p className="text-slate-400 mb-5 sm:mb-8 text-xs sm:text-sm font-normal">
            Update your password to keep your account secure
          </p>

          <Form
            className="flex flex-col gap-4 sm:gap-6"
            onSubmit={handleSubmit(onSubmit)}
          >
            {/* Current Password */}
            <Input
              {...register("password")}
              isInvalid={!!errors.password}
              errorMessage={errors.password?.message}
              label="Current Password"
              labelPlacement="outside"
              placeholder="Enter current password"
              type={visibleFields.current ? "text" : "password"}
              variant="bordered"
              startContent={<FaLock className="text-gray-400 text-[16px]" />}
              endContent={renderEyeButton("current")}
            />

            {/* New Password */}
            <Input
              {...register("newPassword")}
              isInvalid={!!errors.newPassword}
              errorMessage={errors.newPassword?.message}
              label="New Password"
              labelPlacement="outside"
              placeholder="Enter new password"
              type={visibleFields.new ? "text" : "password"}
              variant="bordered"
              startContent={<FaLock className="text-blue-400 text-[16px]" />}
              endContent={renderEyeButton("new")}
            />

            {/* Confirm New Password */}
            <Input
              {...register("rePassword")}
              isInvalid={!!errors.rePassword}
              errorMessage={errors.rePassword?.message}
              label="Confirm New Password"
              labelPlacement="outside"
              placeholder="Confirm new password"
              type={visibleFields.confirm ? "text" : "password"}
              variant="bordered"
              startContent={<FaLock className="text-cyan-400 text-[16px]" />}
              endContent={renderEyeButton("confirm")}
            />

            {/* Password Requirements Box */}
            <div className="w-full bg-gray-50/50 rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-gray-100">
              <p className="text-slate-600 font-medium mb-2 sm:mb-3 text-sm sm:text-base">
                Password must contain:
              </p>
              <ul className="space-y-1.5 sm:space-y-2 text-slate-500 text-xs sm:text-sm">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full shrink-0"></div>
                  At least 8 characters
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full shrink-0"></div>
                  One uppercase letter (A-Z)
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full shrink-0"></div>
                  One lowercase letter (a-z)
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full shrink-0"></div>
                  One Number (1-9)
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full shrink-0"></div>
                  One special character (#?!@$%^&*-)
                </li>
              </ul>
            </div>

            {/* Submit Button */}
            <Button
              className={`w-full font-bold text-sm sm:text-base text-white py-6 sm:py-7 rounded-xl sm:rounded-2xl shadow-lg transition-all ${
                !isValid || isLoading
                  ? "bg-[#707888] cursor-not-allowed"
                  : "bg-linear-to-r from-blue-400 to-cyan-400 shadow-blue-200 hover:opacity-90"
              }`}
              type="submit"
              isDisabled={!isValid || isLoading}
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  Updating Password <FaSpinner className="animate-spin" />
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  Update Password <FaCheck />
                </div>
              )}
            </Button>
          </Form>
        </div>
      </div>
    </>
  );
}
