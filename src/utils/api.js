import axios from "axios";
const USER_API = process.env.REACT_APP_API + "/users";

export const createUser = async (data) => {
  try {
    const result = await fetch(USER_API, {
      method: "POST", // *GET, POST, PUT, DELETE, etc.
      mode: "cors", // no-cors, *cors, same-origin
      cache: "no-cache", // *default, no-cache, reload, force-cache, only-if-cached
      credentials: "same-origin", // include, *same-origin, omit
      headers: {
        "Content-Type": "application/json",
        // 'Content-Type': 'application/x-www-form-urlencoded',
      },
      redirect: "follow", // manual, *follow, error
      referrerPolicy: "no-referrer", // no-referrer, *no-referrer-when-downgrade, origin, origin-when-cross-origin, same-origin, strict-origin, strict-origin-when-cross-origin, unsafe-url
      body: JSON.stringify(data), // body data type must match "Content-Type" header
    });
    return result;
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
