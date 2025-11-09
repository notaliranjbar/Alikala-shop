
import React, { useState } from "react";
import axios from "axios";
import "./SignupPage.css"; 
import { useUsers } from "../UserProvider"; 
import { useNavigate } from "react-router-dom";
import SignupPageHeader from "./SignupHeader";
function SignupPage() {
  const { signup , login} = useUsers();
  const [username, setUsername] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [usernameErr , setUsernameErr] = useState("none");
  const [phoneErr , setPhoneErr] = useState("none");
  const [passErr , setPassErr] = useState("none");
  const [usernameExist , setUsernameExist] = useState(false)
  const [phoneExists , setphoneExists] = useState(false)
  const [submitted, setSubmitted] = useState(false);
  const [currencies , setCurrencies] = useState([{name : "tether" , amount : 1000}])
  const navigate = useNavigate(); 
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);
    const validatePassword = (password) => {
      const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/;
      return regex.test(password);
    }
    if (!validatePassword(password)) {
      setPassErr("block")
      return
    }else{
      setPassErr("none")
    }
    if (!username || !phone || !password) return;
    const response = await axios.get("http://localhost:5000/users");
    const users = response.data;
    if(users.some(user => user.username===username)){
      setUsernameExist(true)
      return;
    }
    if(users.some(user => user.phone===phone)){
      setphoneExists(true)
      return;
    }
    if (!usernameExist && !phoneExists){
      await signup({ username, phone, password, currencies });
      await  login({username , password});
      navigate("/");
    }
};

  return (
    <div className="signup-page">
      <SignupPageHeader/>
      <div className="signup-container">
        <form className="signup-form" onSubmit={handleSubmit}>
          <h2>Sign Up</h2>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={async (e) => {
              setUsername(e.target.value);
              const response = await axios.get("http://localhost:5000/users");
              const users = response.data;
              if(users.some(user => user.username === e.target.value)) {
                setUsernameErr("block");
              } else {
                setUsernameErr("none");
              }
            }}
            className={submitted && !username ? "invalid" : ""}
          />
          <p className="err" style={{display : usernameErr}}>This username already exists please choose another one</p>
          <input
            type="tel"
            placeholder="Phone Number"
            value={phone}
            onChange={async (e) => {
              setPhone(e.target.value);
              const response = await axios.get("http://localhost:5000/users");
              const users = response.data;
              if(users.some(user => user.phone === e.target.value)) {
                setPhoneErr("block");
              } else {
                setPhoneErr("none");
              }
            }}
            className={submitted && !phone ? "invalid" : ""}
          />
          <p className="err" style={{display: phoneErr}}>This phonenumber already exists please choose another one</p>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={submitted && !password ? "invalid" : ""}
          />
          <p className="err" style={{display: passErr}}>Password must have 8letters length and contain at least one uppercase letter, one lowercase letter, and a number</p>
          <button type="submit">Sign Up</button>
        </form>
        <p className="loginFooter fade-up" style={{cursor:"default" , animationDelay:"0.4s"}}>Do you have an account? <a href="/">Log in</a></p>
      </div>
    </div>
  );
}

export default SignupPage;
