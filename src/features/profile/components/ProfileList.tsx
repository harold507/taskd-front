
import type { Profile } from "../types";
import ProfileCard from "./ProfileCard";

interface ProfileListProps {
  profiles: Profile[];
}

export default function ProfileList({ profiles }: ProfileListProps) {
  return (
    <div className="flex flex-col gap-4">
      {profiles.map((profile) => (
        <ProfileCard key={profile.id} profile={profile} />
      ))}
    </div>
  );
}
