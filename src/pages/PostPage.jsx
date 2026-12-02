import { Header } from "../components/Header.jsx";
import { Notifications } from "../components/Notifications.jsx";
import { useQuery } from "@tanstack/react-query";
import { getPostById } from "../api/posts.js";
import { useParams } from "react-router-dom";
import { Post } from "../components/Post.jsx";

export function PostPage() {
  const { postId } = useParams();
  const postsQuery = useQuery({
    queryKey: ["post", postId],
    queryFn: () => getPostById(postId),
  });

  if (postsQuery.isPending) return <p>Loading post...</p>;
  if (postsQuery.isError) return <p>Could not load the post.</p>;

  const post = postsQuery.data;
  if (!post) return <p>Post not found.</p>;

  return (
    <div style={{ padding: 8 }}>
      <Header />
      <Notifications />
      <br />
      <hr />
      <br />
      <div style={{ padding: 8 }}></div>
      <h1>Post Details</h1>
      <Post {...post} />
    </div>
  );
}
