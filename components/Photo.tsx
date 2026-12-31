import { photoSize, photoWidths, type PhotoName } from "@/lib/photos";

type PhotoProps = {
  name: PhotoName;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
};

export function Photo({ name, alt, sizes, priority = false, className }: PhotoProps) {
  const { width, height } = photoSize[name];
  const webp = photoWidths.map((w) => `/images/${name}-${w}.webp ${w}w`).join(", ");
  const jpeg = photoWidths.map((w) => `/images/${name}-${w}.jpg ${w}w`).join(", ");

  return (
    <picture>
      <source type="image/webp" srcSet={webp} sizes={sizes} />
      <img
        className={className}
        src={`/images/${name}-960.jpg`}
        srcSet={jpeg}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
      />
    </picture>
  );
}
