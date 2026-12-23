
import type { Profile } from "../types";

interface ProfileCardProps {
  profile: Profile;
}

export default function ProfileCard({ profile }: ProfileCardProps) {
  return (
    <div className="flex items-center justify-between rounded-lg bg-[#EAF6FF] px-5 py-4">
      <div className="flex min-w-0 items-center gap-4">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-sm font-semibold text-[#0092E4]">
          {profile.id}
        </span>

        <span className="truncate text-sm font-medium text-[#202020]">
          {profile.title}
        </span>
      </div>

      <span className="ml-3 text-xl text-[#0092E4]" aria-hidden="true">
        →
      </span>
    </div>
  );
}
