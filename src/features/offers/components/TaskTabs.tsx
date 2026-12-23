
"use client";

interface TaskTabsProps {
  activeTab: string;
  onChange: (tab: string) => void;
}

const tabs = [
  { id: "backend", label: "Back-End Developer" },
  { id: "devops", label: "Maintenance DevOps" },
  { id: "frontend", label: "Front-End Developer" },
];

export default function TaskTabs({
  activeTab,
  onChange,
}: TaskTabsProps) {
  return (
    <div className="flex w-full items-center justify-center gap-5 border-b border-[#E5E5E5]">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={`flex items-center gap-1.5 border-b-2 px-2 pb-2 text-[11px] transition ${
              isActive
                ? "border-[#0798DC] font-semibold text-[#0798DC]"
                : "border-transparent text-[#B5B5B5] hover:text-[#0798DC]"
            }`}
          >
            <span>{isActive ? "▣" : "♧"}</span>
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
