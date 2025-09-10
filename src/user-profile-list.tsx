
import { UserProfileCard, type UserData } from "./components/user-profile-card";


const users: UserData[] = [
  {
    id: "user1",
    name: "Alice Wonderland",
    avatarUrl: "https://discoverymood.com/wp-content/uploads/2020/04/Mental-Strong-Women-min.jpg",
    email: "alice.w@example.com",
    isOnline: true,
    skills: [
      { name: "React", level: "Advanced" },
      { name: "TypeScript", level: "Intermediate" },
      { name: "CSS", level: "Advanced" },
    ],
  },
  {
    id: "user2",
    name: "Bob The Builder",
    avatarUrl: "https://www.datocms-assets.com/157537/1746630549-for-men-banner.jpg?auto=format,compress&w=1920",
    email: "bob.b@example.com",
    isOnline: false,
    skills: [
      { name: "Project Management", level: "Advanced" },
      { name: "Construction", level: "Beginner" },
    ],
  },
  {
    id: "user3",
    name: "Charlie Chaplin",
    avatarUrl: "https://media.istockphoto.com/id/1289461335/photo/portrait-of-a-handsome-black-man.jpg?s=612x612&w=0&k=20&c=gDibbpmkeV04ta3ociwAgpqcjdeU5sI1nnd78wrnz-g=",
    email: "charlie.c@example.com",
    isOnline: true,
    skills: [
      { name: "Vue.js" },
      { name: "Node.js", level: "Intermediate" },
    ],
  },
];

export default function UserProfileList() {
  const handleViewDetails = (userId: string | number) => {
    alert(`Viewing details for user ID: ${userId}`);
    console.log("View details for:", userId);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
      <h1 className="text-3xl font-bold mb-8">User Profile Cards</h1>
      <div className="flex flex-wrap justify-center">
        {users.map((user) => (
          <UserProfileCard
            key={user.id}
            user={user}
            onViewDetails={handleViewDetails}
          />
        ))}
      </div>
    </div>
  );
}
