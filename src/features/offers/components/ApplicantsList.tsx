
import type { Applicant } from "../types";

import ApplicantCard from "./ApplicantCard";

interface ApplicantsListProps {
  applicants: Applicant[];
}

export default function ApplicantsList({
  applicants,
}: ApplicantsListProps) {
  return (
    <div className="grid grid-cols-1 gap-[17px] md:grid-cols-2">
      {applicants.map((applicant) => (
        <ApplicantCard
          key={applicant.id}
          applicant={applicant}
        />
      ))}
    </div>
  );
}
