import React, { useEffect, useState } from "react";
import api from "../../utils/axios";
import { useParams, useNavigate } from "react-router-dom";
import { useToast } from "../../components/Toast";

export default function EditMenu() {
  const { id } = useParams();
  const [menu, setMenu] = useState(null);
  const [file, setFile] = useState(null);
  const navigate = useNavigate();
  const { show } = useToast();

  useEffect(() => {
    (async () => {
      const res = await api.get("/menu");
      const m = res.data.find((x) => x._id === id);
      setMenu(m);
    })();
  }, [id]);

  const submit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append("name", menu.name);
    fd.append("price", menu.price);
    fd.append("description", menu.description);
    if (file) fd.append("image", file);
    try {
      await api.put(`/menu/${id}`, fd, { headers: { "Content-Type": "multipart/form-data" } });
      show("Updated", "success");
      navigate("/seller/menu");
    } catch (err) {
      show(err.response?.data?.message || "Failed", "error");
    }
  };

  if (!menu) return <div className="container px-4">Loading...</div>;

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gray-50">
      <div className="w-full max-w-md bg-white p-6 border rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
        <h2 className="text-2xl font-semibold mb-5 text-center">Edit Menu</h2>

        <form onSubmit={submit} className="space-y-4">
          <input
            value={menu.name}
            onChange={(e) => setMenu({ ...menu, name: e.target.value })}
            placeholder="Name"
            className="
            w-full p-3 border rounded-lg
            focus:outline-none focus:ring-2 focus:ring-blue-500
            transition-all
          "
          />

          <input
            value={menu.price}
            onChange={(e) => setMenu({ ...menu, price: e.target.value })}
            placeholder="Price"
            className="
            w-full p-3 border rounded-lg
            focus:outline-none focus:ring-2 focus:ring-blue-500
            transition-all
          "
          />

          <textarea
            value={menu.description}
            onChange={(e) => setMenu({ ...menu, description: e.target.value })}
            placeholder="Description"
            className="
            w-full p-3 border rounded-lg h-28 resize-none
            focus:outline-none focus:ring-2 focus:ring-blue-500
            transition-all
          "
          />

          <div className="flex flex-col">
            <label className="text-sm font-medium mb-1 text-gray-700">Replace Image (optional)</label>
            <input
              type="file"
              onChange={(e) => setFile(e.target.files[0])}
              accept="image/*"
              className="
              w-full text-sm
              file:mr-3 file:px-4 file:py-2 file:border file:rounded-lg
              file:bg-blue-600 file:text-white
              file:hover:bg-blue-700
              file:transition-all file:cursor-pointer
            "
            />
          </div>

          <button
            type="submit"
            className="
            w-full bg-blue-600 text-white py-3 rounded-lg font-medium
            hover:bg-blue-700 active:scale-[0.97]
            transition-all duration-200
          "
          >
            Save
          </button>
        </form>
      </div>
    </div>
  );
}
