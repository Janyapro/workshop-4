
import React from "react";

type SkillTagProps = {
  name: string;
  level?: "Beginner" | "Intermediate" | "Advanced";
};

const levelColors: Record<string, string> = {
  Beginner: "bg-green-200 text-green-800",
  Intermediate: "bg-yellow-200 text-yellow-800",
  Advanced: "bg-red-200 text-red-800",
};

export const SkillTag: React.FC<SkillTagProps> = ({ name, level }) => {
  return (
    <span
      className={`inline-block px-2 py-1 rounded-md text-sm font-medium mr-2 mb-2 ${
        level ? levelColors[level] : "bg-gray-200 text-gray-800"
      }`}
    >
      {name} {level && <em>({level})</em>}
    </span>
  );
};
