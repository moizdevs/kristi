"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs } from "swiper/modules";
import { useState } from "react";
import { optimizedImageUrl } from "@/lib/imageUrl";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";

export default function ProductGallery({ images, title = "Product" }) {
  const [thumbs, setThumbs] = useState(null);

  return (
    <div className="flex min-w-0 flex-col gap-4">
      {/* Main slider */}
      <Swiper
        modules={[Navigation, Thumbs]}
        navigation
        thumbs={{ swiper: thumbs }}
        className="product-gallery w-full rounded-sm bg-line"
      >
        {images.map((img, i) => (
          <SwiperSlide key={i}>
            <img
              src={optimizedImageUrl(img, 960)}
              srcSet={`${optimizedImageUrl(img, 640)} 640w, ${optimizedImageUrl(img, 960)} 960w, ${optimizedImageUrl(img, 1280)} 1280w`}
              sizes="(min-width: 1024px) 50vw, 100vw"
              // The first photo is the one visitors see on arrival, so it loads
              // first. The rest wait until they are close to the viewport.
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : "auto"}
              decoding="async"
              className="aspect-4/5 w-full object-cover object-top"
              alt={`${title}, image ${i + 1} of ${images.length}`}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Thumbnails */}
      <Swiper
        onSwiper={setThumbs}
        slidesPerView={4}
        spaceBetween={12}
        watchSlidesProgress
        className="product-thumbs w-full"
      >
        {images.map((img, i) => (
          <SwiperSlide key={i}>
            <img
              src={optimizedImageUrl(img, 200)}
              loading="lazy"
              decoding="async"
              className="aspect-square w-full cursor-pointer rounded-sm object-cover object-top"
              alt={`Show ${title}, image ${i + 1}`}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
