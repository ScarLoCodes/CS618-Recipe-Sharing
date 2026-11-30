//import { Link } from "react-router-dom";
//import { User } from "./User.jsx";
//import { jwtDecode } from "jwt-decode";
import { useAuth } from "../contexts/AuthContext.jsx";
export function Notifications() {
  const [token] = useAuth();
  if (token) {
    //const { sub } = jwtDecode(token);
    return (
      <div>
        Notifications: <span> 0 </span>
      </div>
    );
  }
  return <div>Login to receive notifications.</div>;
}
