
import Image from "next/image";
import { Badge } from "ui/Badge";

import type { TaskDetail } from "../types";

interface TaskCardProps {
  task: TaskDetail;
}

export default function TaskCard({ task }: TaskCardProps) {
  return (
    <article className="relative grid grid-cols-[1fr_195px] gap-5 rounded-[12px] border border-[#0798DC] bg-[#FBFEFF] px-[17px] py-[17px]">
      <div className="flex gap-3">
        <div className="relative h-[50px] w-[57px] shrink-0 overflow-hidden rounded-md">
          {task.image && (
            <Image
              src={task.image}
              alt={task.title}
              fill
              className="object-cover"
            />
          )}
        </div>

        <div className="min-w-0">
          <h3 className="mb-2 text-[11px] font-bold text-[#222222]">
            {task.title}
          </h3>

          <p className="mb-3 text-[10px] leading-[16px] text-[#777777]">
            {task.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {task.skills.map((skill) => (
              <Badge
                key={skill}
                className="border border-[#0798DC] bg-transparent px-2 py-[3px] text-[8px] text-[#0798DC]"
              >
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      <div className="pt-0">
        <div className="mb-6 flex items-center gap-2">
          <span className="text-[12px] text-[#0798DC]">♧</span>
          <span className="whitespace-nowrap text-[12px] font-bold text-[#222222]">
            XOF {task.minBudget} - {task.maxBudget}
          </span>
        </div>

        <div className="flex items-start gap-2">
          <span className="text-[12px] text-[#0798DC]">◷</span>

          <div>
            <p className="text-[10px] text-[#777777]">
              Deadline de tâche
            </p>
            <p className="text-[10px] font-bold text-[#222222]">
              {task.deadline}
            </p>
          </div>
        </div>
      </div>

      <button
        type="button"
        aria-label="Plus d'options"
        className="absolute right-4 top-3 flex h-4 w-4 items-center justify-center rounded border border-[#555555] text-[10px] text-[#444444]"
      >
        ⋯
      </button>
    </article>
  );
}
