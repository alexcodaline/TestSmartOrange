/* eslint-disable no-unused-vars */
import Pin from "../assets/images/Pin.webp";
import Decortion from "../assets/images/CardBuildDecoration.webp";

export default function BuildCard({ building }) {
  const { id, name, year, img, adress, type, tags } = building;

  return (
    <div className="relative flex flex-col bg-[rgba(239,243,245,1)] border border-[rgba(168,168,168,0.2)] px-[14px] py-[20px] transition-transform duration-300 hover:shadow-xl hover:-translate-y-1">
      <div className="absolute -top-8 left-1/2 -translate-x-1/2">
        <img src={Pin} alt="Pin" />
      </div>
      {/*  */}
      <div className="flex justify-between items-center">
        <span className="text-[20px]">{year}</span>
        <span className="px-2 py-1 text-xs font-medium uppercase rounded-full border border-[rgba(168,168,168,0.2)]">
          {type}
        </span>
      </div>
      {/* будівля */}
      <div className="w-full pt-7 pb-3">
        <img
          src={img}
          alt={name}
          loading="lazy"
          className="w-full h-[235px] object-cover"
        />
      </div>
      <h3 className="text-2xl font-semibold text-black pb-7">{name}</h3>
      <p className="text-[20px] font-medium text-black">{adress}</p>
      {/* теги */}
      <div className="pt-7 pb-2.5">
        <p className="text-xs font-medium uppercase text-black">види робіт:</p>
        {Array.isArray(tags) && tags.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 text-xs text-[#737373] uppercase rounded-full border border-[rgba(168,168,168,0.2)]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* декор */}
      <div className="absolute -bottom-[30px] left-1/2 -translate-x-1/2 w-full">
        <img src={Decortion} alt="Card decoration" className="w-full" />
      </div>
    </div>
  );
}
