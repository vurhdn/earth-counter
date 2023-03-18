import logo from "./logo.svg";
import "./App.css";
import earthImage from "./assets/earthImage.jpeg";
import MyVerticallyCenteredModal from "./Component/MyVerticallyCenteredModal";
import { useState } from "react";

function App() {
  const [modalShow, setModalShow] = useState(false);

  const count = "000000000";
  const countArray = count.toString().split("");

  return (
    <div className="App">
      <ul>
        <li>
          <a>About</a>
        </li>
        <li>
          <a href="https://gofund.me/9e8f222a" target="_blank">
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
      <img className="earthImage" src={earthImage} alt="earthImage" />
      <div onClick={() => setModalShow(true)}>
        <span className="joinBtn">Join Now</span>
      </div>
      <MyVerticallyCenteredModal
        show={modalShow}
        onHide={() => setModalShow(false)}
      />
    </div>
  );
}

export default App;
