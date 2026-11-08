"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs } from "swiper/modules";
import { useState } from "react";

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
              src={img}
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
              src={img}
              className="aspect-square w-full cursor-pointer rounded-sm object-cover object-top"
              alt={`Show ${title}, image ${i + 1}`}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
