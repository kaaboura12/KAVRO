"use client";

import Image from "next/image";
import { ZoomIn, ZoomOut } from "lucide-react";
import { useState } from "react";
import type { ProductImage } from "@/types/product";

interface ProductGalleryProps {
  images: ProductImage[];
}

export function ProductGallery({ images }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  const activeImage = images[activeIndex] ?? images[0];

  const handleSelect = (index: number) => {
    setActiveIndex(index);
    setIsZoomed(false);
  };

  return (
    <div className="lg:col-span-7 flex flex-col gap-gutter-md">
      <div className="relative h-80 sm:h-[460px] lg:h-[540px] bg-surface-container border border-outline-variant rounded-sm overflow-hidden">
        <Image
          src={activeImage.src}
          alt={activeImage.alt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 58vw"
          onClick={() => setIsZoomed((prev) => !prev)}
          className={`object-cover transition-transform duration-200 ${
            isZoomed ? "scale-125 cursor-zoom-out" : "cursor-zoom-in"
          }`}
        />
        <button
          type="button"
          onClick={() => setIsZoomed((prev) => !prev)}
          aria-label={isZoomed ? "Zoom out image" : "Zoom in image"}
          className="absolute bottom-3 end-3 inline-flex items-center gap-gutter-xs bg-surface border border-outline-variant text-on-surface px-gutter-sm py-gutter-xs rounded-sm font-mono text-label-sm uppercase hover:border-on-surface transition-colors"
        >
          {isZoomed ? (
            <ZoomOut className="w-4 h-4" aria-hidden="true" />
          ) : (
            <ZoomIn className="w-4 h-4" aria-hidden="true" />
          )}
          <span>{isZoomed ? "RESET" : "ZOOM"}</span>
        </button>
      </div>

      <div
        className="grid grid-cols-5 gap-gutter-sm"
        role="group"
        aria-label="Product gallery thumbnails"
      >
        {images.map((image, index) => {
          const isSelected = index === activeIndex;
          return (
            <button
              key={image.src}
              type="button"
              onClick={() => handleSelect(index)}
              aria-label={`View ${image.label}`}
              aria-pressed={isSelected}
              className={`relative h-16 sm:h-20 rounded-sm overflow-hidden bg-surface-container transition-colors ${
                isSelected
                  ? "border-2 border-primary"
                  : "border border-outline-variant hover:border-on-surface"
              }`}
            >
              <Image
                src={image.src}
                alt={image.label}
                fill
                sizes="120px"
                className="object-cover"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

