import Swal from "sweetalert2";
import ItemService from "../services/item.service";

const ItemCard = ({ item, onUpdate }) => {
  const handleDelete = async (id) => {
    console.log("Deleting item id:", id);
    try {
      const response = await ItemService.deleteItem(id);
      if (response.status === 200) {
        Swal.fire({
          title: "Deleted Item",
          text: "Item deleted successfully!",
          icon: "success",
        }).then(() => {
          window.location.reload();
        });
      }
    } catch (e) {
      console.error(e);
      Swal.fire({
        title: "Error",
        text: "Failed to delete item.",
        icon: "error",
      });
    }
  };

  return (
    <div className="max-w-sm rounded overflow-hidden shadow-lg p-4 bg-white">
      <div className="px-4 py-2">
        <h2 className="font-bold text-xl mb-2">{item.title}</h2>
        <p className="text-gray-700 text-base mb-2">{item.description}</p>

        <div className="text-sm text-gray-600 mb-1">
          <strong>ผู้แต่ง:</strong> {item.author}
        </div>
        <div className="text-sm text-gray-600 mb-1">
          <strong>ประเภท:</strong> {item.category}
        </div>
        <div className="text-sm text-gray-600 mb-1">
          <strong>ราคา:</strong> {item.price} บาท
        </div>
        <div className="text-sm text-gray-600 mb-1">
          <strong>สต็อก:</strong> {item.stock}
        </div>
        <div className="text-sm text-gray-600 mb-1">
          <strong>ISBN:</strong> {item.isbn}
        </div>

        {/* ปุ่ม Update และ Delete */}
        <div className="flex justify-between mt-4">
          <button
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-1 px-4 rounded"
            onClick={() => onUpdate(item)}
          >
            Update
          </button>
          <button
            className="bg-red-500 hover:bg-red-600 text-white font-bold py-1 px-4 rounded"
            onClick={() => handleDelete(item.id)}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ItemCard;
