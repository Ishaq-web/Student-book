import Image from "next/image";
import { cn } from "@/lib/utils";

interface BookImageProps {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
}

export function BookImage({ src, alt, priority = false, className }: BookImageProps) {
  return (
    <div
      className={cn(
        "relative aspect-[5/7] overflow-hidden rounded-[10px] bg-primary-light",
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 220px"
        className="object-cover transition duration-300 group-hover:scale-[1.03]"
        priority={priority}
      />
    </div>
  );
}
