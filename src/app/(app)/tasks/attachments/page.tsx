
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Navbar from "../../../../components/Navbar/Navbar";
import Footer from "../../../../components/Footer/Footer";

import {
  FileUploader,
  AttachmentList,
  type Attachment,
} from "features/task-wizard/attachments";

import { useOfferCreation } from "features/offer-creation/OfferCreationContext";

const initialAttachments: Attachment[] = [
  {
    id: "salade",
    name: "Container de contenu.jpg",
    size: "30 mo",
    image: "/images/Container de contenu.jpg",
    progress: 64,
  },
  {
    id: "pancakes",
    name: "Container de contenu.jpg",
    size: "30 mo",
    image: "/images/pain.jpg",
    progress: 64,
  },
  {
    id: "glace",
    name: "Container de contenu.jpg",
    size: "30 mo",
    image: "/images/glace.jpg",
    progress: 64,
  },
];

function formatFileSize(size: number) {
  if (size < 1024 * 1024) {
    return `${(size / 1024).toFixed(0)} ko`;
  }

  return `${(size / (1024 * 1024)).toFixed(0)} mo`;
}

export default function AttachmentsPage() {
  const { draft, updateTask } = useOfferCreation();
  const task = draft.tasks[0];

  // Images de démonstration de la maquette
  const [demoAttachments, setDemoAttachments] =
    useState<Attachment[]>(initialAttachments);

  // Aperçus des fichiers réellement sélectionnés
  const uploadedAttachments: Attachment[] = useMemo(
    () =>
      task.attachments.map((file, index) => ({
        id: `uploaded-${index}`,
        name: file.name,
        size: formatFileSize(file.size),
        image: file.type.startsWith("image/")
          ? URL.createObjectURL(file)
          : undefined,
        progress: 100,
      })),
    [task.attachments]
  );

  // Nettoyage des URL temporaires des images
  useEffect(() => {
    return () => {
      uploadedAttachments.forEach((attachment) => {
        if (attachment.image?.startsWith("blob:")) {
          URL.revokeObjectURL(attachment.image);
        }
      });
    };
  }, [uploadedAttachments]);

  // Liste complète affichée
  const attachments = [
    ...demoAttachments,
    ...uploadedAttachments,
  ];

  // Ajouter les fichiers au contexte partagé
  const addFiles = (files: File[]) => {
    updateTask(task.id, {
      attachments: [...task.attachments, ...files],
    });
  };

  // Supprimer un fichier
  const removeFile = (id: string) => {
    if (id.startsWith("uploaded-")) {
      const index = Number(id.replace("uploaded-", ""));

      updateTask(task.id, {
        attachments: task.attachments.filter((_, i) => i !== index),
      });

      return;
    }

    setDemoAttachments((current) =>
      current.filter((attachment) => attachment.id !== id)
    );
  };

  return (
    <>
      <Navbar />

      <main className="bg-[#fafafa] px-5 pb-[60px] pt-10 sm:px-10 lg:px-[5.2%]">
        <div className="mx-auto max-w-[1250px]">
          <h1 className="max-w-[470px] text-[29px] font-extrabold leading-[1.1] text-[#292929] sm:text-[30px]">
            Faites parvenir des pièces
            <br className="hidden sm:block" />
            jointes nécessaires à votre
            <br className="hidden sm:block" />
            collaborateur
          </h1>

          {/* Navigation entre les étapes */}
          <nav
            aria-label="Étapes de création de tâche"
            className="mt-12 flex max-w-[510px] items-center gap-6 overflow-x-auto sm:gap-7"
          >
            <Link
              href="/tasks/new"
              className="flex shrink-0 items-center gap-1.5 border-b-2 border-[#65b879] pb-2 text-[15px] font-semibold text-[#65b879]"
            >
              <span className="flex h-4 w-4 items-center justify-center rounded-[5px] bg-[#65b879] text-[11px] text-white">
                ✓
              </span>
              Tâches
            </Link>

            <span className="flex shrink-0 items-center gap-1.5 border-b-2 border-[#d8eadb] pb-2 text-[15px] font-semibold text-[#b6d6ba]">
              <span className="h-4 w-4 rounded-[5px] bg-[#b6d6ba]" />
              Pièces jointes
            </span>

            <Link
              href="/tasks/skills"
              className="shrink-0 border-b-2 border-transparent pb-2 text-[15px] font-medium text-[#d4d4d4] hover:text-[#65b879]"
            >
              Compétences
            </Link>

            <Link
              href="/tasks/tests"
              className="shrink-0 border-b-2 border-transparent pb-2 text-[15px] font-medium text-[#d4d4d4] hover:text-[#65b879]"
            >
              Tests
            </Link>
          </nav>

          {/* Zone de pièces jointes */}
          <section className="mt-10 grid grid-cols-1 overflow-hidden rounded-[16px] bg-white lg:grid-cols-2">
            <FileUploader onFilesSelected={addFiles} />

            <div className="flex min-w-0 flex-col justify-between bg-white">
              <AttachmentList
                attachments={attachments}
                onRemove={removeFile}
              />

              <div className="grid grid-cols-2 gap-3 px-5 pb-8 sm:px-8">
                <Link
                  href="/tasks/new"
                  className="flex h-[42px] items-center justify-center rounded-[7px] border border-[#0796dc] text-[14px] text-[#0796dc] transition hover:bg-blue-50"
                >
                  Précédent
                </Link>

                <Link
                  href="/tasks/skills"
                  className="flex h-[42px] items-center justify-center rounded-[7px] bg-[#0796dc] text-[14px] text-white transition hover:bg-[#0784c2]"
                >
                  Suivant
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
