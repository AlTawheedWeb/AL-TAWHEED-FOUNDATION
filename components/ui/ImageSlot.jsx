import Image from "next/image";
import { ImageIcon } from "lucide-react";

/**
 * Shows the image when `src` is set, otherwise a branded placeholder.
 * The parent must give it a size (it fills its container).
 */
export default function ImageSlot({
  src,
  alt = "",
  label,
  className = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
}) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      ) : (
        <div className="pattern-geo absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-cream-200 via-cream-100 to-gold-300/40 text-gold-700">
          <ImageIcon className="size-8 opacity-60" strokeWidth={1.5} />
          {label && (
            <span className="px-4 text-center text-xs font-medium uppercase tracking-widest opacity-70">
              {label}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
