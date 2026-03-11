import { useContext } from "react";
import { AuthContext } from "./AuthContext";
import { useNavigate } from "react-router-dom";

function Dashboard() {

  const { state, dispatch } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch({ type: "LOGOUT" });
    navigate("/");
  };

  return (
    <div>

      <h1>Welcome to the Dashboard</h1>
      <h2>Hello, {state.user}</h2>
      <p>You have successfully logged in.</p>
      <button onClick={handleLogout}>Logout</button>

    </div>
  );
}

export default Dashboard;