import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";
import User from "./Components/User";

function App() {
  // const [users, setUsers] = useState([]);
  // const [errMsg, setErrMsg] = useState("");

  // fetching data using get and with async await
  // useEffect(() => {
  //   axios.get("https://jsonplaceholder.typicode.com/users")
  //     .then((res) => setUsers(res.data))
  //     .catch((err) => setErrMsg(err.message));
  // }, []);

  // getting data using async await
  // useEffect(() => {
  //     const fetchData = async () => {
  //       try {
  //         const res = await axios.get("https://jsonplaceholder.typicode.com/users");
  //         setUsers(res.data);
  //       } catch(err) {
  //         setErrMsg(err.message);
  //       }
  //     }

  //     fetchData();
  // }, []);

  return (
    <div className="w-full h-screen flex justify-center items-center">
      {/* <div>
        {users.map((user) => (
          <p key={user.id} className="text-lg">
            {user.name}
          </p>
        ))}
      </div>
      <p>{errMsg}</p> */}
      <User/>
    </div>
  );
}

export default App;
