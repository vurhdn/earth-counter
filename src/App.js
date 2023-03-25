import "./App.css";
import earthImage from "./assets/earthImage.jpeg";
import MyVerticallyCenteredModal from "./Component/MyVerticallyCenteredModal";
import { useEffect, useState } from "react";
import { useCookies } from "react-cookie";
import { getUsers } from "./utils/api";
import { getCountArray } from "./utils/general";
import About from "./Component/About";

function App() {
  const [modalShow, setModalShow] = useState(false);
  const [isAbout, setIsAbout] = useState(false);
  const [isUpdate, setIsUpdate] = useState();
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
  }, [isUpdate]);

  const handleSubmit = (data) => {
    setCookie("fetchUser", true, { path: "/" });
    setModalShow(false);
    setUserCount(userCount + 1);
    setIsUpdate("update");
  };

  const handleError = () => {
    setCookie("fetchUser", true, { path: "/" });
    setModalShow(false);
  };

  return (
    <div className="App">
      <div className="star-field">
        <div className="layer"></div>
        <div className="layer"></div>
        <div className="layer"></div>

        <ul>
          <li>
            <a onClick={() => setIsAbout(true)}>About</a>
          </li>
          <li>
            <a
              href="https://gofund.me/9e8f222a"
              target="_blank"
              rel="noreferrer"
            >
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
          <div className="btnWrapper">
            <div className="btns">
              <a
                className="blue-btn btnContent"
                onClick={() => {
                  setModalShow(true);
                  setIsUpdate();
                }}
              >
                Join Now
              </a>
            </div>
            {/* <span className="joinBtn cursor-pointer"> Join Now </span> */}
          </div>
        )}
        <MyVerticallyCenteredModal
          show={modalShow}
          onHide={() => setModalShow(false)}
          onSubmit={handleSubmit}
          handleError={handleError}
        />
        <About setIsAbout={setIsAbout} isAbout={isAbout} />
      </div>
    </div>
  );
}

export default App;
