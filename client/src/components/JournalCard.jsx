import { useEffect } from "react";
import Swal from "sweetalert2";
import JournalsService from "../services/journals.service";

const JournalCard = ({ journal }) => {
  useEffect(() => {}, []);

  const handleDelete = async (id) => {
    console.log("Deleting id:", id);
    try {
      const response = await JournalsService.deleteJournal(id);
      if (response.status === 200) {
        Swal.fire({
          title: "Deleted journal",
          text: "Journal deleted successfully!",
          icon: "success",
        }).then(() => {
          window.location.reload();
        });
      }
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <div className="max-w-sm bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <img
        className="w-full h-48 object-cover"
        src={
          journal.coverImage || "https://via.placeholder.com/300x200?text=No+Image"
        }
        alt={journal.title}
      />

      <div className="p-5">
        <h2 className="text-2xl font-semibold text-gray-800 mb-2 line-clamp-2">
          {journal.title}
        </h2>
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {journal.description || "No description available."}
        </p>

        <div className="space-y-1 text-gray-700 text-sm">
          <p>
            <span className="font-semibold">หมวดหมู่:</span> {journal.category}
          </p>
          <p>
            <span className="font-semibold">เผยแพร่:</span> {journal.publishYear}
          </p>
          <p>
            <span className="font-semibold">ผู้เขียน:</span> {journal.author}
          </p>
          <p>
            <span className="font-semibold">สถานะ:</span>{" "}
            <span
              className={`${
                journal.status === "available" ? "text-green-600" : "text-red-600"
              } font-medium`}
            >
              {journal.status}
            </span>
          </p>
        </div>

        <div className="flex justify-between items-center mt-5">
          <a
            href={`/update-journal/${journal.itemId}`}
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-md transition"
          >
            Update
          </a>
          <button
            onClick={() => handleDelete(journal.itemId)}
            className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-md transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default JournalCard;