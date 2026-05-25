import Image from "next/image";

type RestaurantImageProps = {
  src: string;
  alt: string;
  className?: string;
  fill?: boolean;
  width?: number;
  height?: number;
  priority?: boolean;
  sizes?: string;
  quality?: number;
};

export function RestaurantImage({
  src,
  alt,
  className = "",
  fill,
  width,
  height,
  priority,
  sizes,
  quality = 90,
}: RestaurantImageProps) {
  const useFill = fill ?? (!width && !height);

  if (useFill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        quality={quality}
        className={`object-cover ${className}`}
        priority={priority}
        sizes={sizes ?? "(max-width: 768px) 100vw, 50vw"}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width ?? 2400}
      height={height ?? 1600}
      quality={quality}
      className={className}
      priority={priority}
      sizes={sizes}
    />
  );
}
