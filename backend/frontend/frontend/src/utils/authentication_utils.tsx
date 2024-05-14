import { useUser } from "./user_context";
import 'vite/modulepreload-polyfill'
import React, { useEffect } from "react";
import { AxiosResponse , AxiosError } from 'axios';
import { client } from "./constants";

export const useAuthFunctions = () => {
  const { isAuthenticated, setAuthenticated } = useUser();
  const [registrationToggle, setRegistrationToggle] = React.useState(false);
  const [email, setEmail] = React.useState("");
  const [username, setUsername] = React.useState("");
  const [password, setPassword] = React.useState("");

  useEffect(() => {
    client
      .get("/user/")
      .then(function (res: AxiosResponse) {
        setAuthenticated(true);
      })
      .catch(function (error: AxiosError) {
        setAuthenticated(false);
      });
  }, [setAuthenticated]);

  const submitLogout = async (
    setAuthenticated: React.Dispatch<React.SetStateAction<boolean>>
  ) => {
    try {
      await client.post("/logout/", { withCredentials: true });
      setAuthenticated(false);
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const update_form_btn = () => {
    const formBtn = document.getElementById("form_btn")!;
    formBtn.innerHTML = registrationToggle ? "Register" : "Log in";
    setRegistrationToggle(!registrationToggle);
  };

  const submitRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await client.post("/register/", {
        email: email,
        username: username,
        password: password,
      });
      if (response.status === 201) {
        await submitLogin(e);
      } else {
        throw new Error(
          "Registration failed with status code: " + response.status
        );
      }
    } catch (error) {
      let errorMessage = "Registration failed. Please try again.";
      throw new Error(errorMessage);
    }
  };

  const submitLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await client.post("/login/", {
        email: email,
        password: password,
      });
      if (response.status === 200) {
        setAuthenticated(true);
      } else {
        throw new Error("Login failed with status code: " + response.status);
      }
    } catch (error) {
      let errorMessage = "Login failed. Please try again.";
      throw new Error(errorMessage);
    }
  };

  return {
    isAuthenticated,
    setAuthenticated,
    submitLogout,
    registrationToggle,
    update_form_btn,
    submitRegistration,
    submitLogin,
    email,
    setEmail,
    username,
    setUsername,
    password,
    setPassword,
  };
};