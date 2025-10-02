import Logo from "../Logo";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css/autoplay";
import "swiper/css/navigation";
import "swiper/css";
import bg_header from "./../../assets/images/bg_header.webp";
import bg_header_2 from "./../../assets/images/bg_header_2.webp";
import btnNext from "./../../assets/images/btn_next.webp";
import btnPrev from "./../../assets/images/btn_prev.webp";
import headerDecor from "./../../assets/images/headerDecorarion.webp";
import cloverDecor from "./../../assets/images/cloverDecor.webp";

export default function Header() {
  const slidersData = [
    {
      id: 1,
      name: "Test Slider",
      bg: bg_header,
      textColor: "text-white",
      decoration: headerDecor,
    },
    {
      id: 2,
      name: "Owoooooo",
      bg: bg_header_2,
      textColor: "text-black",
      decoration: null,
    },
  ];

  return (
    <header className="relative w-full ">
      {/* logo */}
      <div className="absolute top-4 inset-x-0 z-20 flex justify-center">
        <Logo />
      </div>
      {/* swiper */}
      <div className="w-full h-full">
        <Swiper
          navigation={{
            nextEl: ".swiper-btn-next",
            prevEl: ".swiper-btn-prev",
          }}
          modules={[Navigation, Autoplay]}
          slidesPerView={1}
          loop={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          className="relative"
        >
          {slidersData.map((slider, index) => (
            <SwiperSlide key={slider.id} className="relative">
              <img
                src={slider.bg}
                alt={`Header background: ${slider.name}`}
                className="w-full h-full object-cover"
              />
              <span
                className={`absolute inset-0 z-20 flex items-center justify-center text-[96px] font-normal ${slider.textColor}`}
              >
                {slider.name}
              </span>
              <div className="absolute w-full flex bottom-0 p-6">
                {slider.decoration && (
                  <img
                    src={slider.decoration}
                    alt="line decoration"
                    className="w-full"
                  />
                )}
                {index === 0 && (
                  <img
                    src={cloverDecor}
                    alt="clover decor"
                    style={{ width: "22px", height: "22px" }}
                  />
                )}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* nav buttons */}
      <div className="absolute top-1/2 left-4 -translate-y-1/2 z-10 swiper-btn-prev cursor-pointer">
        <img src={btnPrev} alt="Previous" />
      </div>
      <div className="absolute top-1/2 right-4 -translate-y-1/2 z-10 swiper-btn-next cursor-pointer">
        <img src={btnNext} alt="Next" />
      </div>
    </header>
  );
}
