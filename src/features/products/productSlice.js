import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

/* READ */
export const fetchProducts = createAsyncThunk(
  "products/fetch",
  async () => {
    const res = await api.get("/products");
    return res.data;
  }
);

/* CREATE */
export const addProduct = createAsyncThunk(
  "products/add",
  async (data) => {
    const res = await api.post("/products/add", data);
    return res.data;
  }
);

/* UPDATE */
export const updateProduct = createAsyncThunk(
  "products/update",
  async ({ id, data }) => {
    const res = await api.put(`/products/${id}`, data);
    return res.data;
  }
);

/* DELETE */
export const deleteProduct = createAsyncThunk(
  "products/delete",
  async (id) => {
    await api.delete(`/products/${id}`);
    return id;
  }
);

const productSlice = createSlice({
  name: "products",
  initialState: {
    list: [],
    total: 0,
    loading: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      /* READ */
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload.products;
        state.total = action.payload.total;
      })

      /* CREATE */
      .addCase(addProduct.fulfilled, (state, action) => {
        state.list.unshift(action.payload);
        state.total += 1;
      })

      /* UPDATE */
      .addCase(updateProduct.fulfilled, (state, action) => {
        const index = state.list.findIndex(
          (p) => p.id === action.payload.id
        );
        if (index !== -1) {
          state.list[index] = action.payload;
        }
      })

      /* DELETE */
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.list = state.list.filter(
          (p) => p.id !== action.payload
        );
        state.total -= 1;
      });
  },
});

export default productSlice.reducer;
