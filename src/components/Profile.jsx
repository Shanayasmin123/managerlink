import { useState, useEffect } from "react";

const defaultProfile = {
  name: "Inspler",
  bio: "E-commerce & Digital Marketing",
  avatar: "https://randomuser.me/api/portraits/men/32.jpg",
};

export default function Profile() {
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem("profile");
    return saved ? JSON.parse(saved) : defaultProfile;
  });

  useEffect(() => {
    localStorage.setItem("profile", JSON.stringify(profile));
  }, [profile]);

  return (
    <div className="bg-white rounded-xl p-6 shadow
      flex gap-4
      transition-all duration-200
      hover:shadow-lg hover:scale-[1.01]"
    >
      <img
        src={profile.avatar}
        className="w-16 h-16 rounded-full"
      />

      <div>
        <h2 className="font-bold">{profile.name}</h2>
        <p className="text-sm text-gray-500">{profile.bio}</p>

        <div className="flex gap-3 mt-2 text-sm text-purple-600">
          <span className="cursor-pointer hover:underline">Instagram</span>
          <span className="cursor-pointer hover:underline">LinkedIn</span>
        </div>
      </div>
    </div>
  );
}
