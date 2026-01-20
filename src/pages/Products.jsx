import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from "../features/products/productSlice";
import ProductModal from "../components/ProductModal";

export default function Products() {
  const dispatch = useDispatch();
  const { list, total, loading } = useSelector((state) => state.products);

  const [modalOpen, setModalOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleAdd = () => {
    setSelected(null);
    setModalOpen(true);
  };

  const handleEdit = (product) => {
    setSelected(product);
    setModalOpen(true);
  };

  const handleSubmit = (data) => {
    if (selected) {
      dispatch(updateProduct({ id: selected.id, data }));
    } else {
      dispatch(addProduct(data));
    }
    setModalOpen(false);
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="flex justify-between mb-6">
        <h2 className="text-2xl font-bold">Products ({total})</h2>
        <button
          onClick={handleAdd}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          + Add Product
        </button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="overflow-x-auto bg-white rounded-lg shadow">
          <table className="min-w-full border-collapse">
            <thead className="bg-gray-100 text-md">
              <tr>
                <th className="px-6 py-3 text-left font-semibold text-gray-700">
                  ID
                </th>
                <th className="px-6 py-3 text-left  font-semibold text-gray-700">
                  Title
                </th>
                <th className="px-6 py-3 text-left font-semibold text-gray-700">
                  Price
                </th>
                <th className="px-6 py-3 text-center font-semibold text-gray-700">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {list.map((p) => (
                <tr key={p.id} className="border-b hover:bg-gray-50 transition">
                  <td className="px-6 py-4 text-md text-gray-800">#{p.id}</td>

                  <td className="px-6 py-4 text-md text-gray-800">{p.title}</td>

                  <td className="px-6 py-4 text-md font-medium text-green-600">
                    ${p.price}
                  </td>

                  <td className="px-6 py-4 text-center space-x-4">
                    <button
                      onClick={() => handleEdit(p)}
                      className="text-blue-600 hover:text-blue-800 font-medium"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => dispatch(deleteProduct(p.id))}
                      className="text-red-600 hover:text-red-800 font-medium"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {list.length === 0 && (
                <tr>
                  <td
                    colSpan="4"
                    className="px-6 py-6 text-center text-gray-500"
                  >
                    No products found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      <ProductModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        product={selected}
      />
    </div>
  );
}
