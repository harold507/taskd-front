
"use client";

export type Attachment = {
  id: string;
  name: string;
  size: string;
  image?: string;
  progress: number;
};

type AttachmentListProps = {
  attachments: Attachment[];
  onRemove: (id: string) => void;
};

export default function AttachmentList({
  attachments,
  onRemove,
}: AttachmentListProps) {
  return (
    <div className="flex h-full min-h-[590px] flex-col justify-between bg-white px-5 py-8 sm:px-8">
      <div className="max-h-[395px] space-y-3 overflow-y-auto pr-2">
        {attachments.map((attachment) => (
          <div
            key={attachment.id}
            className="relative flex min-h-[123px] items-center gap-4 rounded-[10px] bg-[#fafafa] px-4 py-4"
          >
            {attachment.image ? (
              <img
                src={attachment.image}
                alt=""
                className="h-[90px] w-[90px] shrink-0 rounded-[8px] object-cover"
              />
            ) : (
              <div className="flex h-[90px] w-[90px] shrink-0 items-center justify-center rounded-[8px] bg-[#e9f4fa] text-3xl text-[#0796dc]">
                📄
              </div>
            )}

            <div className="min-w-0 flex-1 pr-2">
              <p className="truncate text-[15px] font-bold text-[#292929]">
                {attachment.name}
              </p>

              <p className="mt-1 text-[15px] text-[#999999]">
                {attachment.size}
              </p>

              <div className="mt-4 h-[5px] w-full overflow-hidden rounded-full bg-[#e9e9e9]">
                <div
                  className="h-full rounded-full bg-[#0796dc]"
                  style={{ width: `${attachment.progress}%` }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => onRemove(attachment.id)}
              aria-label={`Supprimer ${attachment.name}`}
              className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-[6px] border border-[#f04438] text-[16px] leading-none text-[#f04438] hover:bg-red-50"
            >
              ×
            </button>
          </div>
        ))}

        {attachments.length === 0 && (
          <p className="py-10 text-center text-sm text-gray-500">
            Aucun fichier ajouté.
          </p>
        )}
      </div>
    </div>
  );
}
