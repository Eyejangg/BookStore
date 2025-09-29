import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import ItemService from "../services/item.service";
import ItemCard from "../components/ItemCard";

function ItemList() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await ItemService.getAllItems();
        setItems(response.data);
      } catch (error) {
        Swal.fire({
          title: "Get All Items",
          icon: "error",
          text: error?.response?.data?.message || error.message,
        });
      }
    };

    fetchData();
  }, []);

  return (
    <div>
      <h2>Bookstore Inventory</h2>
      {items.length > 0 ? (
        items.map((item) => <ItemCard key={item.itemId} item={item} />)
      ) : (
        <p>No items available</p>
      )}
    </div>
  );
}

export default ItemList;
