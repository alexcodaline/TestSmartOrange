import React from "react";
// import decorationBuild from "./../../assets/images/FooterBuildingDecor.webp";
// import decorationBuild2 from "./../../assets/images/FooterBuildingDecoration.webp";
import lineDecoration from "./../../assets/images/FooterDecor.webp";
import instagram from "./../../assets/images/insta.webp";
import fb from "./../../assets/images/fb.webp";
import tiktok from "./../../assets/images/TT.webp";
import youtube from "./../../assets/images/Youtube.webp";

export default function Footer() {
  const socialArr = [
    {
      id: 1,
      name: "instagram",
      link: "https://www.instagram.com/",
      img: instagram,
    },
    { id: 2, name: "facebook", link: "https://www.facebook.com/", img: fb },
    { id: 3, name: "TikTok", link: "https://www.TikTok.com/", img: tiktok },
    {
      id: 4,
      name: "Youtube",
      link: "https://www.Youtube.com/",
      img: youtube,
    },
  ];

  return (
    <footer className="mb-16  mx-16 ">
      <div className="flex md:flex-row  w-full ">
        <div className="flex flex-col w-1/2 p-4  md:p-8 gap-10">
          <div className="pb-4">
            <img src={lineDecoration} alt="footer decoration" />
          </div>
          <h3 className="text-6xl pb-8">Контакти</h3>
          <div className="grid gap-20 lg:grid-cols-2 md:grid-cols-1 md:gap-10">
            <div className="flex flex-col gap-4">
              <h3 className="text-2xl font-semibold">Головний офіс:</h3>
              <a
                href="mailto:smartorangetest@gmail.com"
                className="text-lg font-medium hover:text-blue-600 transition-colors"
              >
                SmartorangeTest@gmail.com
              </a>
              <a
                href="https://www.google.com/maps/place/FG48+MG"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-white rounded-full bg-black px-4 py-2 w-max hover:opacity-80 transition"
              >
                Відкрити на Google map
              </a>
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-4">Наші соцмережі:</h3>
              <div className="flex gap-4">
                {socialArr.map(({ id, name, link, img }) => (
                  <a
                    key={id}
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className="w-10 h-10 rounded-full overflow-hidden hover:opacity-80 transition"
                  >
                    <img
                      src={img}
                      alt={name}
                      className="w-full h-full object-contain"
                    />
                  </a>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-4 md:gap-0">
              <h3 className="text-2xl font-semibold">Телефон відділів:</h3>
              <a
                href="tel:(044) 444-44-44"
                className="flex items-center gap-1  md:text-[15px] text-lg font-medium text-gray-600 hover:text-blue-600 transition-colors"
              >
                📞 (044) 444-44-44{" "}
                <span className="text-xs uppercase text-gray-500">
                  (Юридичний відділ)
                </span>
              </a>
              <a
                href="tel:(055) 555-55-55"
                className="flex items-center gap-1  md:text-[15px] text-lg font-medium text-gray-600 hover:text-blue-600 transition-colors"
              >
                📞 (055) 555-55-55{" "}
                <span className="text-xs uppercase text-gray-500">
                  (Бухгалтерія)
                </span>
              </a>
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="text-2xl font-semibold">Email:</h3>
              <a
                href="mailto:office@smarto.ua"
                className="text-lg font-medium hover:text-blue-600 transition-colors"
              >
                office@smarto.ua
              </a>
            </div>
          </div>
        </div>

        {/*  */}

        <div class="w-1/2 flex xl:min-h-170 lg:min-h-100 md:min-h-50">
          <div className="relative flex w-full items-start">
            <div className="absolute inset-0 z-1 overflow-visible">
              <span
                className="absolute top-0 text-[96px] z-[100]"
                style={{
                  color: "#1a1a1a",
                  mixBlendMode: "overlay",
                  filter: "contrast(1.4) brightness(0.9) saturate(1.2)",
                }}
              >
                Якість
              </span>
              <div className="absolute inset-0 z-2 bg-contain bg-no-repeat bg-[url('./assets/images/FooterBuildingDecor.webp')]"></div>
              <div className="absolute z-0 left-40 inset-0 bg-contain bg-no-repeat bg-[url('./assets/images/FooterBuildingDecoration.webp')]"></div>
              <span
                className="absolute right-[180px] text-blue-200 bottom-10 text-[96px] z-[99]"
                style={{
                  mixBlendMode: "difference",
                  color: "white",
                }}
              >
                понад усе
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
