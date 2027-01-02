"use client";

import { AspectRatio } from "@/design-system/components/aspect-ratio";
import Image from "next/image";

interface PostImageProps {
  src: string;
  alt: string;
}

export function PostImage({ src, alt }: PostImageProps) {
  return (
    <div className="col-span-3 mx-auto my-8 w-full max-w-112.5 sm:max-w-150 md:col-span-1 md:col-start-2 lg:max-w-200">
      <AspectRatio ratio={16 / 9}>
        <Image
          width={800}
          height={450}
          src={src}
          alt={alt}
          className="rounded object-cover"
        />
      </AspectRatio>
    </div>
  );
}
