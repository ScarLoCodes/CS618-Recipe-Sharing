//import { Link } from "react-router-dom";
//import { User } from "./User.jsx";
//import { jwtDecode } from "jwt-decode";
import { useAuth } from "../contexts/AuthContext.jsx";
import { useNotif } from "../hooks/useNotif.js";
import { Notif } from "./Notif.jsx";
import { Fragment } from "react";
export function Notifications() {
  const [token] = useAuth();
  const { notifications } = useNotif();
  if (token) {
    //const { sub } = jwtDecode(token);
    return (
      <div>
        <h2>Notifications</h2>
        {notifications.map((notif, index) => (
          <Fragment key={`${notif.sent} - ${index}`}>
            <Notif {...notif} />
            <hr />
          </Fragment>
        ))}
      </div>
    );
  }
  return <div>Login to receive notifications.</div>;
}
