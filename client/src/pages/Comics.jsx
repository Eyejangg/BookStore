import { useState, useEffect } from "react";
import ComicsService from "../services/comics.service";
import Swal from "sweetalert2";
import ComicCard from "../components/ComicCard";

const Comics = () => {
  const [comics, setComics] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await ComicsService.getAllComics();

        if (response.status === 200) {
          setComics(response.data);
        }
      } catch (error) {
        Swal.fire({
          title: "Get All Comics",
          icon: "error",
          text: error?.response?.data?.message || error.message,
        });
      }
    };
    fetchData();
  }, []);

  return (
    <div className="p-8 bg-gradient-to-br from-purple-100 via-purple-200 to-purple-300 min-h-screen font-sans">
      {/* Header */}
      <div className="flex justify-between items-center mb-10 border-b-4 border-purple-700 pb-4">
        <h1 className="text-4xl font-extrabold text-purple-900 tracking-wider drop-shadow-lg">
          Comic Collection
        </h1>
        <a
          href="/add-comic"
          className="bg-purple-700 hover:bg-purple-800 text-white font-bold py-2 px-6 rounded-lg shadow-lg transition duration-300"
        >
          + Add Comic
        </a>
      </div>

      {/* Comics grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {comics?.data?.map((comic) => (
          <ComicCard key={comic.itemId} comic={comic} />
        ))}
      </div>
    </div>
  );
};

export default Comics;
