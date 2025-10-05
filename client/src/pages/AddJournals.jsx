import { useState } from "react";
import JournalsService from "../services/journals.service";
import Swal from "sweetalert2";
import { useNavigate } from "react-router";

const AddJournals = () => {
  const navigate = useNavigate();
  const [journalData, setJournalData] = useState({
    title: "",
    author: "",
    category: "",
    publishYear: "",
    issn: "1", 
    volume: "",
    issue: "",
    publicationFrequency: "",
    publisher: "",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;



    setJournalData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { title, author, issn } = journalData;

    if (!title || !author || !issn) {
      Swal.fire({
        title: "Validation Error",
        text: "Please fill in all required fields (Title, Author, ISSN)",
        icon: "warning",
      });
      return;
    }

    if (!issn.startsWith("978")) {
      Swal.fire({
        title: "Invalid ISSN",
        text: "ISSN must start with 978",
        icon: "error",
      });
      return;
    }

    try {
      const dataToSend = {
        ...journalData,
        publishYear: parseInt(journalData.publishYear) || 0,
      };

      const newJournal = await JournalsService.createJournal(dataToSend);

      if (newJournal.status === 201) {
        Swal.fire({
          title: "Success",
          text: newJournal.data.message || "Journal added successfully",
          icon: "success",
        }).then(() => {
          setJournalData({
            title: "",
            author: "",
            category: "",
            publishYear: "",
            issn: "978",
            volume: "",
            issue: "",
            publicationFrequency: "",
            publisher: "",
            description: "",
          });
          navigate("/journals");
        });
      }
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: error?.response?.data?.message || "Failed to add journal",
        icon: "error",
      });
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-6 py-12">
      <div className="w-full max-w-2xl rounded-xl bg-white p-10 shadow-md">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          📰 Add New Journal
        </h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {[
            { label: "Title *", name: "title", type: "text" },
            { label: "Author *", name: "author", type: "text" },
            { label: "Category", name: "category", type: "text" },
            { label: "Publish Year", name: "publishYear", type: "number" },
            { label: "ISSN *", name: "issn", type: "text" },
            { label: "Volume", name: "volume", type: "text" },
            { label: "Issue", name: "issue", type: "text" },
            { label: "Publisher", name: "publisher", type: "text" },
          ].map(({ label, name, type }) => (
            <div key={name}>
              <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
                {label}
              </label>
              <input
                id={name}
                name={name}
                type={type}
                value={journalData[name]}
                onChange={handleChange}
                required={label.includes("*")}
                className="block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm text-gray-900 focus:border-indigo-500 focus:ring-indigo-500 text-sm"
              />
            </div>
          ))}

          <div>
            <label htmlFor="publicationFrequency" className="block text-sm font-medium text-gray-700 mb-1">
              Publication Frequency
            </label>
            <select
              id="publicationFrequency"
              name="publicationFrequency"
              onChange={handleChange}
              value={journalData.publicationFrequency}
              className="block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm text-gray-900 focus:border-indigo-500 focus:ring-indigo-500 text-sm"
            >
              <option value="">Select Frequency</option>
              <option value="MONTHLY">Monthly</option>
              <option value="QUARTERLY">Quarterly</option>
              <option value="YEARLY">Yearly</option>
            </select>
          </div>

          <div className="col-span-1 sm:col-span-2">
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows="3"
              value={journalData.description}
              onChange={handleChange}
              className="block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm text-gray-900 focus:border-indigo-500 focus:ring-indigo-500 text-sm"
            ></textarea>
          </div>

          <div className="col-span-1 sm:col-span-2">
            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              ➕ Add Journal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddJournals;
