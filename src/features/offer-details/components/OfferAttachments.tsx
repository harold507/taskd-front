
import type { OfferAttachment } from "../types";

interface OfferAttachmentsProps {
  attachments: OfferAttachment[];
}

export default function OfferAttachments({
  attachments,
}: OfferAttachmentsProps) {
  return (
    <section className="rounded-xl bg-white p-5 shadow-sm">
      <h2 className="text-base font-semibold text-black">
        Pièces jointes
      </h2>

      <div className="mt-4 border-t border-gray-200">
        {attachments.map((attachment, index) => (
          <div
            key={attachment.id}
            className="flex items-center justify-between gap-4 border-b border-gray-100 py-4 last:border-b-0"
          >
            {/* Nom du fichier */}
            <div className="flex min-w-0 items-center gap-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5 shrink-0 text-black"
              >
                <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.82-2.83l8.49-8.48" />
              </svg>

              {attachment.fileUrl ? (
                <a
                  href={attachment.fileUrl}
                  download
                  className={`truncate text-sm hover:text-[#0092E4] ${
                    index === 0
                      ? "text-[#0092E4]"
                      : "text-black"
                  }`}
                >
                  {attachment.fileName}
                </a>
              ) : (
                <span
                  className={`truncate text-sm ${
                    index === 0
                      ? "text-[#0092E4]"
                      : "text-black"
                  }`}
                >
                  {attachment.fileName}
                </span>
              )}
            </div>

            {/* Icône de téléchargement */}
            {attachment.fileUrl ? (
              <a
                href={attachment.fileUrl}
                download
                aria-label={`Télécharger ${attachment.fileName}`}
                className="shrink-0 text-black transition-colors hover:text-[#0092E4]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <path d="m7 10 5 5 5-5" />
                  <path d="M12 15V3" />
                </svg>
              </a>
            ) : (
              <span
                aria-label="Téléchargement indisponible"
                className="shrink-0 text-black"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <path d="m7 10 5 5 5-5" />
                  <path d="M12 15V3" />
                </svg>
              </span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
