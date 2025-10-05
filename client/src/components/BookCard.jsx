const BookCard = ({ book }) => {
  const handleDelete = async (id) => {
    try {
      const response = await BooksService.deleteBook(id);
      if (response.status === 200) {
        Swal.fire({
          title: "Deleted book",
          text: "Book deleted successfully!",
          icon: "success",
        }).then(() => {
          window.location.reload();
        });
      }
    } catch (e) {
      console.log(e);
      Swal.fire({
        title: "Error",
        text: "Failed to delete the book.",
        icon: "error",
      });
    }
  };

  return (
    <div className="max-w-sm bg-white rounded-lg border border-gray-300 shadow-sm overflow-hidden transition hover:shadow-md">
      <img
        className="w-full h-48 object-cover"
        src={book.coverImage || "https://via.placeholder.com/300x200?text=No+Image"}
        alt={book.title}
      />

      <div className="p-6 font-sans text-gray-800">
        <h2 className="text-xl font-semibold mb-2">{book.title}</h2>
        <p className="text-sm mb-4 text-gray-600">
          {book.description || "No description available."}
        </p>

        <div className="space-y-1 text-sm text-gray-700">
          <p>
            <span className="font-semibold">หมวดหมู่: </span>{book.category || "-"}
          </p>
          <p>
            <span className="font-semibold">เผยแพร่: </span>{book.publishYear || "-"}
          </p>
          <p>
            <span className="font-semibold">ผู้เขียน: </span>{book.author || "-"}
          </p>
          <p>
            <span className="font-semibold">สถานะ: </span>
            <span className={book.status === "available" ? "text-green-700 font-semibold" : "text-red-700 font-semibold"}>
              {book.status || "-"}
            </span>
          </p>
        </div>

        <div className="flex justify-between mt-6">
          <a
            href={`/update/${book.itemId}`}
            className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Update
          </a>
          <button
            onClick={() => handleDelete(book.itemId)}
            className="px-4 py-2 bg-red-700 hover:bg-red-800 text-white text-sm font-medium rounded focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
