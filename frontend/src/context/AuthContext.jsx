
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";

import axios from "../axios/api"

const AuthContext = createContext();

const API_URL = `${import.meta.env.VITE_API_URL}/auth`;

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // GET CURRENT USER
  const getuser = useCallback(async () => {
    try {
      const response = await axios.get(`${API_URL}/me`, {
        withCredentials: true,
      });

      setUser(response.data.user);

      return response.data.user;
    } catch (error) {
      setUser(null);

      const status = error.response?.status;
      const message = error.response?.data?.message;

      // Redirect only when the logged-in account is inactive
      if (
        status === 403 &&
        message === "Account is inactive" &&
        window.location.pathname !== "/login"
      ) {
        window.location.replace("/login");
      }

      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  // CHECK USER ON INITIAL LOAD ONLY
  useEffect(() => {
    getuser();
  }, [getuser]);

  // REGISTER
  const register = async (data) => {
    const response = await axios.post(
      `${API_URL}/register`,
      data,
      {
        withCredentials: true,
      }
    );


    return response.data;
  };

  // LOGIN
  const login = async (data) => {
    const response = await axios.post(
      `${API_URL}/login`,
      data,
      {
        withCredentials: true,
      }
    );

    return response.data;
  };

  // LOGOUT
  const logout = async () => {
    try {
      await axios.post(
        `${API_URL}/logout`,
        {},
        {
          withCredentials: true,
        }
      );
    } finally {
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        loading,
        register,
        login,
        logout,
        getuser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
