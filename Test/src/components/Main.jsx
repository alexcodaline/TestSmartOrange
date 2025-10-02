import React, { useState, useEffect } from "react";
import Spinner from "./layouts/Spinner";
import BuildCard from "./BuildCard";
import FilterCards from "./Filter"; 

const API_URL = "https://test.smarto.agency/smarto_complexes_list.json";

async function fetchData() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error data:", error);
    return null;
  }
}

export default function Main() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);
  const [activeFilter, setActiveFilter] = useState("Усі");
  const defaultShow = 3;

  useEffect(() => {
    const getData = async () => {
      const result = await fetchData();
      setData(result || []);
      setLoading(false);
    };
    getData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Spinner
          size="w-20 h-20"
          color="text-blue-600"
          message="Завантаження пропозицій"
        />
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <p className="flex items-center justify-center text-[40px] font-normal h-[100px]">
        Немає даних &#128580;
      </p>
    );
  }
// фільтр
  const filteredData = activeFilter === "Усі"
    ? data
    : data.filter(item => item.type === activeFilter);
// пагінація
  const showAllByDefault = filteredData.length <= defaultShow;
  const cardsToShow = showAll || showAllByDefault
    ? filteredData
    : filteredData.slice(0, defaultShow);

  return (
    <main className="flex flex-col justify-between my-[100px] mx-[60px]">
      <div>
        <h2 className="text-2xl font-bold mb-[40px] text-gray-800">
          Збудовані обʼєкти
        </h2>
        <FilterCards 
          activeFilter={activeFilter} 
          onFilterChange={setActiveFilter} 
        />
      </div>

      <div className="grid gap-x-[13%] gap-y-[80px] grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 justify-between">
        {cardsToShow.map((build, index) => (
          <BuildCard key={`${build.id}-${index}`} building={build} />
        ))}
      </div>

      {!showAllByDefault && (
        <div className="flex justify-center mt-[100px]">
          <button
            onClick={() => setShowAll(!showAll)}
            className="text-[14px] cursor-pointer uppercase"
          >
            {showAll ? "ПОКАЗАТИ МЕНШЕ ↑" : "ЗАВАНТАЖИТИ ЩЕ ⭣"}
          </button>
        </div>
      )}
    </main>
  );
}