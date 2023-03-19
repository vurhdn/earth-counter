import axios from "axios";
const USER_API = process.env.REACT_APP_API + "/users";

export const createUser = async (data) => {
  try {
    const result = await axios.post(USER_API, data);
    const responseData = await result.data;
    console.log("result", responseData);
    return responseData;
  } catch (e) {
    return Promise.reject(e);
  }
};

export const getUsers = async (data) => {
  try {
    const result = await axios.get(USER_API);
    const responseData = await result.data;
    return responseData;
  } catch (e) {
    return Promise.reject(e);
  }
};
