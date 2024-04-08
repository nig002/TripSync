import { useUser } from "./user_context";
import 'vite/modulepreload-polyfill'
import React, { useEffect } from 'react';
import axios from 'axios'
import { AxiosResponse , AxiosError } from 'axios';

axios.defaults.xsrfCookieName = 'csrftoken';
axios.defaults.xsrfHeaderName = 'X-CSRFToken';
axios.defaults.withCredentials = true;

export const client = axios.create({
  baseURL: "http://127.0.0.1:8000"
});

export const useAuthFunctions = () => {
  const { isAuthenticated, setAuthenticated } = useUser();
  const [registrationToggle, setRegistrationToggle] = React.useState(false);
  const [email, setEmail] = React.useState('');
  const [username, setUsername] = React.useState('');
  const [password, setPassword] = React.useState('');

 
  useEffect(() => {
    client.get("/user/")
      .then(function (res: AxiosResponse) {
        setAuthenticated(true);
      })
      .catch(function (error: AxiosError) {
        setAuthenticated(false);
      });
  }, [setAuthenticated]);

  const submitLogout = async (setAuthenticated: React.Dispatch<React.SetStateAction<boolean>>) => {
    try {
      await client.post("/logout/", { withCredentials: true });
      setAuthenticated(false);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };
  
  const update_form_btn = () => {
    const formBtn = document.getElementById("form_btn")!;
    formBtn.innerHTML = registrationToggle ? "Register" : "Log in";
    setRegistrationToggle(!registrationToggle);
  };

  const submitRegistration = (e: React.FormEvent) => {
    e.preventDefault();
    client.post(
      "/register/",
      {
        email: email,
        username: username,
        password: password
      }
    ).then(function (res: AxiosResponse) {
      client.post(
        "/login/",
        {
          email: email,
          password: password
        }
      ).then(function (res: AxiosResponse) {
        setAuthenticated(true);
      });
    });
  };

  const submitLogin = (e: React.FormEvent) => {
    e.preventDefault();
    client.post(
      "/login/",
      {
        email: email,
        password: password
      }
    ).then(function (res: AxiosResponse) {
      setAuthenticated(true);
    });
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