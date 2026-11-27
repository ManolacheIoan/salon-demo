/* eslint-disable @next/next/no-img-element -- export static: imaginile sunt pre-optimizate (WebP responsive) */
import { imageMeta, stock, type ImgKey } from "@/content/images";
import { basePath } from "@/lib/theme";

const widths = [640, 1024, 1600];

export const imgSrc = (k: ImgKey, w = 1024) => `${basePath}/images/${k}-${w}.webp`;
export const imgSrcSet = (k: ImgKey) => widths.map((w) => `${imgSrc(k, w)} ${w}w`).join(", ");

type Props = {
  k: ImgKey;
  sizes: string;
  className?: string;
  priority?: boolean;
  alt?: string;
};

/** Imagine responsive (srcset WebP), lazy implicit, cu width/height pentru zero CLS. */
export function Img({ k, sizes, className = "", priority, alt }: Props) {
  const m = imageMeta[k];
  return (
    <img
      src={imgSrc(k)}
      srcSet={imgSrcSet(k)}
      sizes={sizes}
      width={m.w}
      height={m.h}
      alt={alt ?? stock[k].alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding={priority ? "sync" : "async"}
      className={`photo ${className}`}
    />
  );
}
