import axios from 'axios'

const USER_ENDPOINT = `/user`;

// Retrieve user data
const getUserData = async () => {
    try {
      const response = await axios.get(`${USER_ENDPOINT}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching user data:', error);
      throw error;
    }
  };
  
  // Update user data
  const updateUserData = async (userData: {}) => {
    try {
      const response = await axios.put(`${USER_ENDPOINT}/`, userData);
      return response.data;
    } catch (error) {
      console.error('Error updating user data:', error);
      throw error;
    }
  };

  const getUserById = async (id: number) => {
    try {
      const response = await axios.get(`/user/${id}/`);
      return response.data;
    } catch (error) {
      console.error('Error fetching user data:', error);
      throw error;
    }
  }
  
  
  export const userService = {
    getUserData,
    updateUserData,
    getUserById
  };