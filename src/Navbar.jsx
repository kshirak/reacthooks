import { useContext } from "react";
import { AuthContext } from "./AuthContext";

function Navbar() {

  const { state } = useContext(AuthContext);

  return (
    <div>
      {state.isLoggedIn
        ? `Welcome ${state.user}`
        : "Please Login"}
    </div>
  );
}

export default Navbar;