import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const UsersContext = createContext();

export const UsersProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = async (username, password) => {
    try {
      const res = await axios.get(
        `http://localhost:5000/users?username=${username}&password=${password}`
      );
      if (res.data.length > 0) {
        setUser(res.data[0]);
        return true;
      }
      return false;
    } catch (err) {
      console.error("Login error:", err);
      return false;
    }
  };

  const signup = async ({ username, password, phone }) => {
    const newUser = {
      id: username,
      username,
      phone,
      password,
      ownedItems : [],
    };
    const res = await axios.post("http://localhost:5000/users", newUser);
    setUser(res.data);
  };

  const updateUser = async (updatedUser) => {
    if (!user) return;
    try {
      const res = await axios.put(
        `http://localhost:5000/users/${encodeURIComponent(user.id)}`,
        updatedUser
      );
      setUser(res.data);
    } catch (err) {
      console.error("Update error:", err);
    }
  };

  const updateUserUsername = async (newUsername) => {
    if (!user) return;
    await updateUser({ ...user, username: newUsername });
  };

  const updateUserPhonenumber = async (newPhone) => {
    if (!user) return;
    await updateUser({ ...user, phone: newPhone });
  };

  const updateUserPassword = async (newPassword) => {
    if (!user) return;
    await updateUser({ ...user, password: newPassword });
  };

  const updateOwnedItems = async (newItems) => {
    if (!user) return;
    await updateUser({ ...user, ownedItems: newItems });
  };

  return (
    <UsersContext.Provider
      value={{
        user,
        login,
        signup,
        updateOwnedItems,
        updateUserUsername,
        updateUserPhonenumber,
        updateUserPassword,
        updateUser,
      }}
    >
      {children}
    </UsersContext.Provider>
  );
};

export const useUsers = () => useContext(UsersContext);
