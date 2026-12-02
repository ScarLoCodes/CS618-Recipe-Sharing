import PropTypes from "prop-types";
import { User } from "./User.jsx";
import { Link } from "react-router-dom";
export function Notif({ author, message, sent, postId }) {
  return (
    <span>
      {" "}
      <User id={author} />
      <Link to={`/posts/${postId}`}>View Post</Link> - {message} - {sent}
    </span>
  );
}
Notif.propTypes = {
  author: PropTypes.string.isRequired,
  message: PropTypes.string.isRequired,
  sent: PropTypes.string.isRequired,
  postId: PropTypes.string.isRequired,
};
