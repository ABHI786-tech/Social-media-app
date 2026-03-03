import React, { useContext } from "react";
import Post from "./post";
import { PostListData } from "../store/postListContext";

const PostList = () => {
  const { postList } = useContext(PostListData);
  console.log(postList, "postlist");
  return (
    <div className="postList">
      {postList.map((post) => (
        <Post key={post.id} post={post} />
      ))}
    </div>
  );
};

export default PostList;
