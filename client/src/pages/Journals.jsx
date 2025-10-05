import { useState, useEffect } from "react";
import JournalsService from "../services/journals.service";
import Swal from "sweetalert2";
import JournalCard from "../components/JournalCard";

const Journals = () => {
  const [journals, setJournals] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await JournalsService.getAllJournals();

        if (response.status === 200) {
          setJournals(response.data);
        }
      } catch (error) {
        Swal.fire({
          title: "Get All Journals",
          icon: "error",
          text: error?.response?.data?.message || error.message,
        });
      }
    };
    fetchData();
  }, []);

  return (
    <div className="p-8 bg-[#fdf6e3] min-h-screen font-serif">
      {/* Header */}
      <div className="flex justify-between items-center mb-10 border-b-2 border-yellow-800 pb-4">
        <h1 className="text-4xl font-bold text-yellow-900 tracking-wide">My Journal Collection</h1>
        <a
          href="/add-journal"
          className="bg-yellow-800 hover:bg-yellow-900 text-white font-semibold py-2 px-5 rounded shadow-lg transition duration-300"
        >
          + Add New Journal
        </a>
      </div>

      {/* Journals grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {journals?.data?.map((journal) => (
          <JournalCard key={journal.itemId} journal={journal} />
        ))}
      </div>
    </div>
  );
};

export default Journals;
