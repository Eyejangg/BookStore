import { useState, useEffect } from "react";
import BooksService from "../services/book.service";
import Swal from "sweetalert2";
import BookCard from "../components/BookCard";

const Book = () => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await BooksService.getAllBooks([]);

        if (response.status === 200) {
          setBooks(response.data);
        }
      } catch (error) {
        Swal.fire({
          title: "Get All Activities",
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
        <h1 className="text-4xl font-bold text-yellow-900 tracking-wide">My Book Library</h1>
        <a
          href="/add-book"
          className="bg-yellow-800 hover:bg-yellow-900 text-white font-semibold py-2 px-5 rounded shadow-lg transition duration-300"
        >
          + Add New Book
        </a>
      </div>

      {/* Books grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {books?.data?.map((book) => (
          <BookCard key={book.itemId} book={book} />
        ))}
      </div>
    </div>
  );
};

export default Book;
