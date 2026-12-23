import Image from "next/image";

interface AvatarProps {
  src?: string;
  alt: string;
  size?: number;
  className?: string;
}

export default function Avatar({
  src,
  alt,
  size = 40,
  className = "",
}: AvatarProps) {
  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-full bg-[#E5E5E5] ${className}`}
      style={{ width: size, height: size }}
    >
      {src && (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={`${size}px`}
          className="object-cover"
        />
      )}
    </div>
  );
}