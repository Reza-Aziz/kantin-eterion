import React, { useEffect, useState, useContext } from "react";
import api from "../../utils/axios";
import MenuCard from "../../components/MenuCard";
import { CartContext } from "../../context/CartContext";
import { useToast } from "../../components/Toast";

export default function MenuList() {
  const [menus, setMenus] = useState([]);
  const { addItem } = useContext(CartContext);
  const { show } = useToast();

  useEffect(() => {
    fetchMenus();
  }, []);
  const fetchMenus = async () => {
    const res = await api.get("/menu");
    setMenus(res.data);
  };

  const onAdd = (menu) => {
    addItem({ menuId: menu._id, name: menu.name, price: menu.price, quantity: 1, sellerId: menu.sellerId._id || menu.sellerId });
    show("Ditambahkan ke keranjang", "success");
  };

  return (
    <div className="container px-4 grid grid-cols-1 md:grid-cols-3 gap-4">
      {menus.map((m) => (
        <MenuCard key={m._id} menu={m} onAdd={onAdd} />
      ))}
    </div>
  );
}
