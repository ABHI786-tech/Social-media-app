import { createContext, useReducer } from "react";

export const PostListData = createContext({
  postList: [],
  addPost: () => {},
  deletePost: () => {},
});

const postListReducer = (currPost, action) => {
  let newPostList = currPost;
  if (action.type === "delete_post") {
    newPostList = currPost.filter((post) => post.id !== action.payload.postId);
  } else if (action.type === "add_post") {
    newPostList = [action.payload, ...currPost];
  }
  return newPostList;
};

export const PostListProvider = ({ children }) => {
  const [postList, dispatchPostList] = useReducer(
    postListReducer,
    Default_PostList,
  );
  const addPost = (userId, title, body, reactions, tags) => {
    console.log(userId, title, body, reactions, tags);
    dispatchPostList({
      type: "add_post",
      payload: {
        id: Date.now(),
        title: title,
        body: body,
        reactions: reactions,
        userId: userId,
        tags: tags,
      },
    });
  };

  const deletePost = (postId) => {
    console.log(`the deleted post id : ${postId}`);
    dispatchPostList({
      type: "delete_post",
      payload: {
        postId,
      },
    });
  };

  return (
    <PostListData.Provider
      value={{
        postList,
        addPost,
        deletePost,
      }}
    >
      {children}
    </PostListData.Provider>
  );
};

const Default_PostList = [
  {
    id: "1",
    title: "going to mumbai",
    body: "hi friends, i am going to mumbai for summer vacation",
    reactions: 12,
    userId: "user-9",
    tags: ["vacation", "traveling", "mumbai"],
  },
  {
    id: "2",
    title: "latest news of punjab",
    body: "the latest news of punjab is here please follow us for update",
    reactions: 18,
    userId: "user-4",
    tags: ["punjab", "update", "news"],
  },
];
