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
  
  // Update user profile picture
  const updateUserProfilePicture = async (userId: number, pictureFile: string) => {
    try {
      const formData = new FormData();
      formData.append('profilePicture', pictureFile);
  
      const response = await axios.put(`${USER_ENDPOINT}/${userId}/profile-picture`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      console.error('Error updating profile picture:', error);
      throw error;
    }
  };


  const getUserInfoById = async (userId: number) => {
    try {
      const response = await axios.get(`${USER_ENDPOINT}/${userId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching user data:', error);
      throw error;
    }
  }
  
  export const userService = {
    getUserData,
    updateUserData,
    updateUserProfilePicture,
    getUserInfoById,
  };