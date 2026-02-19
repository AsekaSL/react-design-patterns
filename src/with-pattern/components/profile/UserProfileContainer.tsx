import { useState, useEffect } from "react";
import axios from "axios";
import type { FormData, User } from "../../../lib/data";
import UserProfilePresenter from "./UserProfilePresenter";

const UserProfileContainer = ({ userId }: { userId: string }) => {
  const [user, setUser] = useState<User | null>(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUserData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/api/users/${userId}`,
      );
      setUser(response.data);
    } catch (err) {
      setError("Failed to fetch user data");
    } finally {
      setLoading(false);
    }
  };

  const fetchUserPosts = async () => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/api/users/${userId}/posts`,
      );
      setPosts(response.data);
    } catch (err) {
      console.error("Failed to fetch posts");
    }
  };

  const handleRetry = () => {
    fetchUserData();
  };

  const handleUpdateUser = async (updateUserData: FormData) => {
    // This function can be used to perform additional logic before saving the profile
    try {
      const response = await axios.put(
        `${import.meta.env.VITE_API_BASE_URL}/api/users/${userId}`,
        updateUserData
      );
      setUser(response.data);
    } catch (err) {
      setError("Failed to update profile");
    }
  };

  useEffect(() => {
    fetchUserData();
    fetchUserPosts();
  }, [userId]);

  return (
    <UserProfilePresenter
      user={user}
      posts={posts}
      loading={loading}
      error={error}
      onRetry={handleRetry}
      onUpdateUser={handleUpdateUser}
    />
  );
};

export default UserProfileContainer;
