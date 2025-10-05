import { useState } from "react";
import ComicsService from "../services/comics.service";
import Swal from "sweetalert2";
import { useNavigate } from "react-router";

const AddComics = () => {
  const navigate = useNavigate();
  const [comicData, setComicData] = useState({
    title: "",
    author: "",
    category: "",
    publishYear: "",
    isbn: "978", 
    series: "",
    volumeNumber: "",
    illustrator: "",
    colorType: "",
    targetAge: "",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;



    setComicData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { title, author, isbn } = comicData;
    if (!title || !author || !isbn) {
      Swal.fire({
        title: "Validation Error",
        text: "Please fill in all required fields (Title, Author, ISBN)",
        icon: "warning",
      });
      return;
    }

    if (!isbn.startsWith("978")) {
      Swal.fire({
        title: "Invalid ISBN",
        text: "ISBN must start with 978",
        icon: "error",
      });
      return;
    }

    try {
      const dataToSend = {
        title: comicData.title,
        author: comicData.author,
        category: comicData.category || undefined,
        publishYear: comicData.publishYear
          ? parseInt(comicData.publishYear)
          : undefined,
        isbn: comicData.isbn,
        series: comicData.series || undefined,
        volumeNumber: comicData.volumeNumber
          ? parseInt(comicData.volumeNumber)
          : undefined,
        illustrator: comicData.illustrator || undefined,
        colorType: comicData.colorType || undefined,
        targetAge: comicData.targetAge || undefined,
        description: comicData.description || undefined,
      };

      // ลบ field ที่เป็น undefined หรือ ค่าเป็น string ว่าง
      Object.keys(dataToSend).forEach((key) => {
        if (
          dataToSend[key] === undefined ||
          dataToSend[key] === "" ||
          dataToSend[key] === null
        ) {
          delete dataToSend[key];
        }
      });

      const newComic = await ComicsService.createComic(dataToSend);

      if (newComic.status === 201) {
        Swal.fire({
          title: "Success",
          text: newComic.data.message || "Comic added successfully",
          icon: "success",
        }).then(() => {
          setComicData({
            title: "",
            author: "",
            category: "",
            publishYear: "",
            isbn: "978",
            series: "",
            volumeNumber: "",
            illustrator: "",
            colorType: "",
            targetAge: "",
            description: "",
          });
          navigate("/comics");
        });
      }
    } catch (error) {
      console.error("Error adding comic:", error);
      Swal.fire({
        title: "Error",
        text:
          error?.response?.data?.message ||
          error.message ||
          "Failed to add comic",
        icon: "error",
      });
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-6 py-12">
      <div className="w-full max-w-2xl rounded-xl bg-white p-10 shadow-md">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          📖 Add New Comic
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          {[
            { label: "Title *", name: "title", type: "text" },
            { label: "Author *", name: "author", type: "text" },
            { label: "Category", name: "category", type: "text" },
            { label: "Publish Year", name: "publishYear", type: "number" },
            { label: "ISBN *", name: "isbn", type: "text" },
            { label: "Series", name: "series", type: "text" },
            { label: "Volume Number", name: "volumeNumber", type: "number" },
            { label: "Illustrator", name: "illustrator", type: "text" },
          ].map(({ label, name, type }) => (
            <div key={name}>
              <label
                htmlFor={name}
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                {label}
              </label>
              <input
                id={name}
                name={name}
                type={type}
                value={comicData[name]}
                onChange={handleChange}
                required={label.includes("*")}
                className="block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm text-gray-900 focus:border-purple-500 focus:ring-purple-500 text-sm"
              />
            </div>
          ))}

          <div>
            <label
              htmlFor="colorType"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Color Type
            </label>
            <select
              id="colorType"
              name="colorType"
              onChange={handleChange}
              value={comicData.colorType}
              className="block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm text-gray-900 focus:border-purple-500 focus:ring-purple-500 text-sm"
            >
              <option value="">Select color type</option>
              <option value="FULL_COLOR">Full Color</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="targetAge"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Target Age
            </label>
            <select
              id="targetAge"
              name="targetAge"
              onChange={handleChange}
              value={comicData.targetAge}
              className="block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm text-gray-900 focus:border-purple-500 focus:ring-purple-500 text-sm"
            >
              <option value="">Select target age</option>
              <option value="TEEN">Teen</option>
            </select>
          </div>

          <div className="col-span-1 sm:col-span-2">
            <label
              htmlFor="description"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows="3"
              value={comicData.description}
              onChange={handleChange}
              className="block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm text-gray-900 focus:border-purple-500 focus:ring-purple-500 text-sm"
            ></textarea>
          </div>

          <div className="col-span-1 sm:col-span-2">
            <button
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              ➕ Add Comic
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddComics;
