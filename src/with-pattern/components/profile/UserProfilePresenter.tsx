import { useState } from "react";
import type { FormData, User } from "../../../lib/data";
import ErrorMessage from "../common/ErrorMessage";
import LoadingSpinner from "../common/LoadingSpinner";
import PostList from "../post/PostList";
import ProfileHeader from "./ProfileHeader";

interface UserProfilePresenterProps {
  user: User | null;
  posts: any[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  onUpdateUser: (formData: FormData) => any;
}

const UserProfilePresenter = ({
  user,
  posts,
  loading,
  error,
  onRetry,
  onUpdateUser,
}: UserProfilePresenterProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    bio: "",
  });

  if (loading) {
    return <LoadingSpinner message="Loading user profile..." />;
  }

  if (error) {
    return (
      <ErrorMessage
        title="Error Loading Profile"
        message={error}
        onRetry={onRetry}
      />
    );
  }

  const handleSaveProfile = async () => {
    const result: any = await onUpdateUser(formData);
    if (result.success) {
      setIsEditing(false);
    }
  };

  const hanldeCancelEdit = () => {
    setIsEditing(false);
    if (user) {
      setFormData({
        name: user.name,
        email: user.email,
        bio: user.bio,
      });
    }
  }

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <div className="user-profile">
      <ProfileHeader
        user={user}
        isEditing={isEditing}
        formData={formData}
        onStartEdit={() => setIsEditing(true)}
        onCancelEdit={hanldeCancelEdit}
        onSaveProfile={handleSaveProfile}
        onInputChange={handleInputChange}
      />
      <PostList posts={posts} />
    </div>
  );
};

export default UserProfilePresenter;
