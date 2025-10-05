import { useState } from "react";
import BooksService from "../services/book.service";
import Swal from "sweetalert2";
import { useNavigate } from "react-router";

const AddBooks = () => {
  const navigate = useNavigate();
  const [bookData, setBookData] = useState({
    title: "",
    author: "",
    category: "",
    publishYear: "",
    isbn: "978", // เริ่มต้นด้วย 978
    publisher: "",
    edition: "",
    pageCount: "",
    language: "",
    genre: "",
    description: "",
    coverImage: "",
    location: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    // ตรวจสอบให้ ISBN ต้องเริ่มต้นด้วย 978
    if (name === "isbn" && !value.startsWith("978")) {
      return;
    }

    setBookData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!bookData.title || !bookData.author || !bookData.isbn) {
      Swal.fire({
        title: "Validation Error",
        text: "Please fill in all required fields",
        icon: "warning",
      });
      return;
    }

    if (!bookData.isbn.startsWith("978")) {
      Swal.fire({
        title: "Invalid ISBN",
        text: 'ISBN must start with "978"',
        icon: "error",
      });
      return;
    }

    try {
      const dataToSend = {
        ...bookData,
        publishYear: parseInt(bookData.publishYear),
        pageCount: parseInt(bookData.pageCount),
      };

      const newBook = await BooksService.createBook(dataToSend);

      if (newBook.status === 201) {
        Swal.fire({
          title: "Success",
          text: newBook.data.message || "Book added successfully",
          icon: "success",
        }).then(() => {
          navigate("/");
        });
      }
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: error?.response?.data?.message || "Failed to add book",
        icon: "error",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-3xl rounded-xl bg-white p-10 shadow-lg">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-8">
          📚 Add New Book
        </h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {[
            { label: "Title *", name: "title", type: "text" },
            { label: "Author *", name: "author", type: "text" },
            { label: "Category", name: "category", type: "text" },
            { label: "Publish Year", name: "publishYear", type: "number" },
            { label: "ISBN *", name: "isbn", type: "text" },
            { label: "Publisher", name: "publisher", type: "text" },
            { label: "Edition", name: "edition", type: "text" },
            { label: "Page Count", name: "pageCount", type: "number" },
            { label: "Language", name: "language", type: "text" },
            { label: "Genre", name: "genre", type: "text" },
            { label: "Cover Image URL", name: "coverImage", type: "text" },
            { label: "Location", name: "location", type: "text" },
          ].map(({ label, name, type }) => (
            <div key={name}>
              <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
                {label}
              </label>
              <input
                id={name}
                name={name}
                type={type}
                value={bookData[name]}
                onChange={handleChange}
                required={label.includes("*")}
                className="block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm text-gray-900 focus:border-blue-500 focus:ring-blue-500 text-sm"
              />
            </div>
          ))}

          {/* Full width description */}
          <div className="col-span-1 sm:col-span-2">
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows="3"
              value={bookData.description}
              onChange={handleChange}
              className="block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm text-gray-900 focus:border-blue-500 focus:ring-blue-500 text-sm"
            ></textarea>
          </div>

          <div className="col-span-1 sm:col-span-2">
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              ➕ Add Book
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddBooks;
