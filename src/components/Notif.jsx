import PropTypes from "prop-types";
import { User } from "./User.jsx";
export function Notif({ author, message, sent }) {
  return (
    <span>
      {" "}
      <User id={author} /> - {message} - {sent}
    </span>
  );
}
Notif.propTypes = {
  author: PropTypes.string.isRequired,
  message: PropTypes.string.isRequired,
  sent: PropTypes.string.isRequired,
};
