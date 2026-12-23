
import type { Collaborator, CollaboratorStat } from "../types";

interface CollaboratorProfileProps {
  collaborator: Collaborator;
  stats: CollaboratorStat[];
}

export default function CollaboratorProfile({
  collaborator,
  stats,
}: CollaboratorProfileProps) {
  return (
    <section className="rounded-xl bg-white p-6 shadow-sm sm:p-8">
      {/* Informations du collaborateur et score */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-[1fr_120px]">
        <div>
          <div className="flex items-center gap-5">
            {/* Placeholder de la photo */}
            <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-gray-200 text-sm font-medium text-gray-500">
              Photo
            </div>

            <div className="min-w-0">
              <h1 className="text-xl text-gray-900">
                <strong>HESSANON</strong>{" "}
                {collaborator.name.replace("HESSANON ", "")}
              </h1>

              <p className="mt-2 text-sm text-gray-600">
                {collaborator.expertise}
              </p>

              <p className="mt-2 text-sm text-gray-600">
                <span className="mr-2 text-sky-600">✉</span>
                {collaborator.email}
              </p>

              <p className="mt-1 text-sm text-gray-600">
                <span className="mr-2 text-sky-600">♧</span>
                {collaborator.phone}
              </p>
            </div>
          </div>

          {/* Boutons d'action */}
          <div className="mt-6 flex flex-wrap gap-3">
            <button className="rounded-md bg-sky-600 px-6 py-2.5 text-sm font-medium text-white">
              Accepter
            </button>

            <button className="rounded-md bg-[#245d78] px-6 py-2.5 text-sm font-medium text-white">
              Nouveau quiz
            </button>

            <button className="rounded-md border border-sky-600 px-6 py-2.5 text-sm font-medium text-sky-600">
              Refuser
            </button>
          </div>
        </div>

        {/* Score du quiz */}
        <div className="flex items-center justify-center">
          <div
            className="flex h-28 w-28 items-center justify-center rounded-full"
            style={{
              background:
                "conic-gradient(from 220deg, #159bd5 0deg 234deg, #f2b92c 234deg 295deg, #eeeeee 295deg 360deg)",
            }}
          >
            <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-white">
              <span className="text-2xl font-bold text-gray-900">
                {collaborator.quizScore}%
              </span>
              <span className="text-xs text-gray-500">Score quiz</span>
            </div>
          </div>
        </div>
      </div>

      {/* Statistiques intégrées dans la carte */}
      <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {stats.map((stat, index) => {
          const styles = [
            {
              background: "bg-[#edf8f0]",
              iconBackground: "bg-[#d3efdc]",
              iconColor: "text-green-600",
            },
            {
              background: "bg-[#fff8e8]",
              iconBackground: "bg-[#ffedc2]",
              iconColor: "text-amber-600",
            },
            {
              background: "bg-[#fff1e9]",
              iconBackground: "bg-[#ffdfd0]",
              iconColor: "text-orange-600",
            },
          ];

          const style = styles[index % styles.length];

          return (
            <div
              key={stat.id}
              className={`flex items-center gap-3 rounded-lg p-4 ${style.background}`}
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${style.iconBackground} ${style.iconColor}`}
              >
                {index === 0 ? "✓" : index === 1 ? "★" : "◷"}
              </div>

              <div>
                <p className="text-xl font-bold text-gray-900">
                  {stat.value}
                </p>
                <p className="text-xs text-gray-600">{stat.label}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
