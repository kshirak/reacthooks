import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "./AuthContext";

function Login(){

  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const { dispatch } = useContext(AuthContext);

  const handleLogin = (e)=>{
    e.preventDefault();

    if(username){

      dispatch({
        type: "LOGIN",
        payload: username
      });

      navigate("/dashboard");

    }else{
      alert("Enter username");
    }
  }

  return(
    <form onSubmit={handleLogin}>
      <h2>Login</h2>

      <input
        type="text"
        placeholder="Username"
        onChange={(e)=>setUsername(e.target.value)}
      />

      <br/><br/>

      <button type="submit">Login</button>
    </form>
  )
}

export default Login;