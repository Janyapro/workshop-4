import React from "react";
import { SkillTag } from "./tag-skill";

export type UserData = {
  id: string | number;
  name: string;
  avatarUrl?: string;
  email: string;
  isOnline: boolean;
  skills: { name: string; level?: "Beginner" | "Intermediate" | "Advanced" }[];
};

type UserProfileCardProps = {
  user: UserData;
  onViewDetails: (userId: string | number) => void;
};

export const UserProfileCard: React.FC<UserProfileCardProps> = ({
  user,
  onViewDetails,
}) => {
  return (
    <div className="max-w-xs bg-white rounded-xl shadow-md p-4 m-3 text-center">
      <img
        src={user.avatarUrl || "https://via.placeholder.com/100"}
        alt={user.name}
        className="w-20 h-20 rounded-full mx-auto mb-3"
      />
      <h3 className="text-lg font-semibold">{user.name}</h3>
      <p className="text-gray-600 text-sm">{user.email}</p>
      <div className="mt-2">
        <span
          className={`inline-flex items-center text-sm ${
            user.isOnline ? "text-green-600" : "text-gray-500"
          }`}
        >
          ● {user.isOnline ? "Online" : "Offline"}
        </span>
      </div>

      <div className="mt-3 text-left">
        <strong>Skills:</strong>
        <div className="mt-1 flex flex-wrap">
          {user.skills.map((skill, idx) => (
            <SkillTag key={idx} name={skill.name} level={skill.level} />
          ))}
        </div>
      </div>

      <button
        onClick={() => onViewDetails(user.id)}
        className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md"
      >
        View Details
      </button>
    </div>
  );
};
