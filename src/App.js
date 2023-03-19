import "./App.css";
import earthImage from "./assets/earthImage.jpeg";
import MyVerticallyCenteredModal from "./Component/MyVerticallyCenteredModal";
import { useEffect, useState } from "react";
import { useCookies } from "react-cookie";
import { getUsers } from "./utils/api";
import { getCountArray } from "./utils/general";

function App() {
  const [modalShow, setModalShow] = useState(false);
  const [userCount, setUserCount] = useState(0);
  const [cookies, setCookie] = useCookies(["fetchUser"]);

  const countArray = getCountArray(userCount);
  const isRegisteredUser = cookies.fetchUser ? true : false;

  useEffect(() => {
    // const interval = setInterval(() => {
    getUsers().then((count) => setUserCount(count));
    // }, 5000);
    // return () => {
    //   clearInterval(interval);
    // };
  }, [modalShow]);

  const handleSubmit = (data) => {
    setCookie("fetchUser", true, { path: "/" });
    setModalShow(false);
  };

  return (
    <div className="App">
      <ul>
        <li>
          <a href="#11">About</a>
        </li>
        <li>
          <a href="https://gofund.me/9e8f222a" target="_blank" rel="noreferrer">
            Contribute
          </a>
        </li>
      </ul>
      <div className="counter">
        {countArray.map((count) => (
          <span class="clock-block">
            <span class="clock-val">{count}</span>
          </span>
        ))}
      </div>
      <div>
        <img className="earthImage" src={earthImage} alt="earthImage" />
      </div>
      {isRegisteredUser ? (
        <div>
          <span className="joinBtn "> Joined </span>
        </div>
      ) : (
        <div onClick={() => setModalShow(true)}>
          <span className="joinBtn cursor-pointer"> Join Now </span>
        </div>
      )}
      <MyVerticallyCenteredModal show={modalShow} onHide={() => setModalShow(false)} onSubmit={handleSubmit} />
    </div>
  );
}

export default App;
