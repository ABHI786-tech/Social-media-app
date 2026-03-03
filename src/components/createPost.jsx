import React, { useContext, useRef, useState } from "react";
import styles from "./createPost.module.css";
import { PostListData } from "../store/postListContext";

const CreatePost = () => {
  const { addPost } = useContext(PostListData);
  const userIdElement = useRef();
  const titleElement = useRef();
  const bodyElement = useRef();
  const reactionsElement = useRef();
  const tagsElement = useRef();

  const submitHandler = (e) => {
    e.preventDefault();
    const userId = userIdElement.current.value;
    const title = titleElement.current.value;
    const body = bodyElement.current.value;
    const reactions = reactionsElement.current.value;
    const tags = tagsElement.current.value.split(",");

    userIdElement.current.value = "";
    titleElement.current.value = "";
    bodyElement.current.value = "";
    reactionsElement.current.value = "";
    tagsElement.current.value = "";

    addPost(userId, title, body, reactions, tags);
  };

  return (
    <div className={styles.container}>
      <form className={styles.card} onSubmit={submitHandler}>
        <h2 className={styles.title}>🚀 Create A Post</h2>

        {/* Input Section */}
        {/* UserID  */}
        <label className={styles.label} htmlFor="userId">
          User id
        </label>
        <input
          name="userId"
          id="userId"
          ref={userIdElement}
          placeholder="enter your User ID"
          className={styles.input}
        />

        {/* title  */}
        <label className={styles.label} htmlFor="title">
          Title
        </label>
        <input
          name="title"
          id="title"
          type="text"
          ref={titleElement}
          placeholder="What's the story?"
          className={styles.input}
        />

        {/* discreption  */}
        <label className={styles.label} htmlFor="body">
          Description
        </label>
        <textarea
          name="body"
          id="body"
          rows={5}
          ref={bodyElement}
          placeholder="enter the description for the post"
          className={styles.textarea}
        />

        {/* reactions  */}
        <label className={styles.label} htmlFor="reactions">
          Reactions
        </label>
        <input
          type="number"
          name="reactions"
          id="reactions"
          ref={reactionsElement}
          // placeholder="enter the description for the post"
          className={styles.input}
        />

        {/* hashtags  */}
        <label className={styles.label} htmlFor="tags">
          Hashtags
        </label>
        <input
          type="text"
          name="tags"
          id="tags"
          ref={tagsElement}
          placeholder="enter hashtags and ends with (,)"
          className={styles.input}
        />
        {/* submit button  */}
        <button type="submit" className={styles.button}>
          Post
        </button>
      </form>
    </div>
  );
};

export default CreatePost;
