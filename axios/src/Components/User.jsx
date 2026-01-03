import React, { useState } from "react";
import axios from "axios";

const User = () => {

  const [userData, setUserData] = useState({username:"", mobilenumber:""});

  const handleChange = (e) => {
    setUserData({...userData, [e.target.name]: e.target.value})
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("https://jsonplaceholder.typicode.com/users", userData)
    .then((res) => console.log(res));
  }

  const handleUpdate = (e) => {
    e.preventDefault();
    axios.put("https://jsonplaceholder.typicode.com/users/1", userData)
    .then((res) => console.log(res));
  }

  const handleDelete = (e) => {
    e.preventDefault();
    axios.delete("https://jsonplaceholder.typicode.com/users/1")
    .then((res) => console.log(res));
  }
  return (
    <div className="w-full h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white rounded-lg shadow-md p-10 w-100">
        <h2 className="text-3xl font-bold text-center mb-6">Sign Up</h2>
        
        <form className="space-y-4">
          <input
            type="text"
            className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-base outline-none text-gray-700 py-2 px-3 transition-colors duration-200"
            placeholder="Username"
            name="username"
            value={userData.username}
            onChange={handleChange}
            autoComplete="off"
          />
          
          <input
            type="text"
            className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-base outline-none text-gray-700 py-2 px-3 transition-colors duration-200"
            placeholder="Mob Number"
            name="mobilenumber"
            value={userData.mobilenumber}
            onChange={handleChange}
            autoComplete="off"
          />
          
          <button type="submit" className="w-full text-white bg-indigo-600 hover:bg-indigo-700 py-2 rounded text-base font-medium transition-colors duration-200" onClick={handleSubmit}>
            Sign Up
          </button>
          <button className="w-full text-white bg-indigo-600 hover:bg-indigo-700 py-2 rounded text-base font-medium transition-colors duration-200" onClick={handleUpdate}>
            Update
          </button>
          <button className="w-full text-white bg-indigo-600 hover:bg-indigo-700 py-2 rounded text-base font-medium transition-colors duration-200" onClick={handleDelete}>
            Delete
          </button>
        </form>
      </div>
    </div>
  );
};

export default User;
