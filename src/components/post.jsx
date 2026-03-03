import React, { useContext } from "react";
import { TiDelete } from "react-icons/ti";
import { PostListData } from "../store/postListContext";

const Post = ({ post }) => {
  const { deletePost } = useContext(PostListData);
  return (
    <>
      <div className="card" style={{ width: "54rem", margin: "8px" }}>
        {/* <img src="..." className="card-img-top" alt="..." /> */}
        <div className="card-body">
          <h5 className="card-title">
            {post.title}{" "}
            <span
              className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
              onClick={() => deletePost(post.id)}
            >
              <TiDelete />
              <span className="visually-hidden">unread messages</span>
            </span>
          </h5>

          <p className="card-text">{post.body}</p>
          {post?.tags.map((tag) => {
            return (
              <a
                href="#"
                key={tag}
                className="tag-btn btn btn-outline-secondary"
              >
                #{tag}
              </a>
            );
          })}
          <div className="alert alert-success reaction-section" role="alert">
            {/* likes  */}
            <button type="button" className="btn position-relative">
              Likes
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                {post.reactions}
              </span>
            </button>
            {/* comments  */}
            <button type="button" className="btn position-relative">
              Comments
              {/* <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                {post.reactions - 10}
              </span> */}
            </button>
            {/* share  */}
            <button type="button" className="btn position-relative">
              Share
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-secondary">
                {post.reactions - post.reactions / 2}
              </span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Post;
