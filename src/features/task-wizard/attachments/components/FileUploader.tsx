
"use client";

import { useRef, useState } from "react";

type FileUploaderProps = {
  onFilesSelected: (files: File[]) => void;
};

export default function FileUploader({
  onFilesSelected,
}: FileUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFiles = (files: FileList | null) => {
    if (!files) return;

    onFilesSelected(Array.from(files));

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <div
      onDragOver={(event) => {
        event.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={(event) => {
        event.preventDefault();
        setIsDragging(false);
        handleFiles(event.dataTransfer.files);
      }}
      className={`flex min-h-[590px] w-full flex-col items-center justify-center border border-dashed px-6 text-center transition-colors ${
        isDragging
          ? "border-[#0796dc] bg-blue-50"
          : "border-[#d2d2d2] bg-white"
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        multiple
        accept=".jpg,.jpeg,.png,.pdf,.docx,.ppt,.pptx"
        className="hidden"
        onChange={(event) => handleFiles(event.target.files)}
      />

      <h2 className="max-w-[370px] text-[24px] font-bold leading-[1.15] text-[#252525]">
        Glisser déposer les
        <br />
        images et/ou documents
      </h2>

      <p className="mt-4 text-[16px] text-[#333333]">
        format: jpg, png, pdf, docx, ppt
      </p>

      <div className="my-10 flex w-full max-w-[325px] items-center gap-3">
        <div className="h-px flex-1 bg-[#d3d3d3]" />
        <span className="text-[17px] text-black">OU</span>
        <div className="h-px flex-1 bg-[#d3d3d3]" />
      </div>

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="w-full max-w-[328px] rounded-[7px] bg-[#0796dc] px-5 py-3 text-[15px] text-white transition hover:bg-[#0784c2]"
      >
        Ajouter un fichier
      </button>
    </div>
  );
}
