import { useState } from "react";
import { useNavigate } from "react-router";
import ItemService from "../services/item.service";
import Swal from "sweetalert2";

const AddItem = () => {
  const navigate = useNavigate();

  const [item, setItem] = useState({
    title: "",
    author: "",
    category: "",
    publishYear: "",
    isbn: "",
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
    setItem((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    try {
      const response = await ItemService.createItem(item);
      console.log(response);
      if (response.status === 200) {
        Swal.fire({
          title: "Add new item",
          text: "Item added successfully!",
          icon: "success",
        }).then(() => {
          setItem({
            title: "",
            author: "",
            category: "",
            publishYear: "",
            isbn: "",
            publisher: "",
            edition: "",
            pageCount: "",
            language: "",
            genre: "",
            description: "",
            coverImage: "",
            location: "",
          });
          navigate("/items");
        });
      }
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: error?.response?.data?.message || error.message,
        icon: "error",
      });
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-6 py-12">
      <div className="w-full max-w-md space-y-8 rounded-xl bg-white p-8 shadow-md">
        <h2 className="text-2xl font-bold text-center">Add New Item</h2>
        <form className="space-y-4">
          {Object.keys(item).map((key) => (
            <div key={key}>
              <label className="block text-sm font-medium text-gray-700">
                {key}
              </label>
              <input
                type={
                  ["publishYear", "pageCount"].includes(key) ? "number" : "text"
                }
                name={key}
                value={item[key]}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border px-3 py-2 text-gray-900 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              />
            </div>
          ))}

          <button
            type="button"
            onClick={handleSubmit}
            className="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-500"
          >
            Add Item
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddItem;
