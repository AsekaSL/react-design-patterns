import type { FormData, User } from "../../../lib/data";

interface ProfileHeaderProps {
  user: User | null;
  isEditing: boolean;
  formData: FormData;
  onStartEdit: () => void;
  onInputChange: (field: keyof FormData, value: string) => void;
  onCancelEdit: () => void;
  onSaveProfile: () => void;
}
const ProfileHeader = ({
  user,
  isEditing,
  formData,
  onStartEdit,
  onInputChange,
  onCancelEdit,
  onSaveProfile,
}: ProfileHeaderProps) => {
  if (!user) {
    return null; // or a fallback UI
  }

  return (
    <div className="profile-header">
      <img
        src={user.avatar || "/default-avatar.png"}
        alt={`${user.name}'s avatar`}
        className="avatar"
      />
      {!isEditing ? (
        <div className="profile-info">
          <h1>{user.name}</h1>
          <p className="email">{user.email}</p>
          <p className="bio">{user.bio}</p>
          <button onClick={onStartEdit} className="edit-btn">
            Edit Profile
          </button>
        </div>
      ) : (
        <div className="profile-form">
          <input
            type="text"
            value={formData.name}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              onInputChange("name", e.target.value)
            }
            placeholder="Name"
          />
          <input
            type="email"
            value={formData.email}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              onInputChange("email", e.target.value)
            }
            placeholder="Email"
          />
          <textarea
            value={formData.bio}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
              onInputChange("bio", e.target.value)
            }
            placeholder="Bio"
          />
          <div className="form-actions">
            <button onClick={onCancelEdit}>Cancel</button>
            <button onClick={onSaveProfile}>Save</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileHeader;
