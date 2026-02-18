import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { toast } from "react-toastify";
const crops = [
  { _id: "1a2b3c4d", isOrganic: true,  name: "Tomato",      category: { name: "Vegetables" },      price: 45.25, image:"https://www.bing.com/th/id/OIP.JJhRCdcbDVHgd7cCnaz0_gHaEo?w=273&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2" },
  { _id: "2b3c4d5e", isOrganic: true, name: "Potato",      category: { name: "Vegetables" },      price: 30.75, image:"https://www.bing.com/th/id/OIP.BXkVzvxQbYhoT3CdQ9xbzQHaE8?w=233&h=211&c=8&rs=1&qlt=90&o=6&cb=12&dpr=1.3&pid=3.1&rm=2"},
  { _id: "3c4d5e6f", isOrganic: true,  name: "Onion",       category: { name: "Vegetables" },      price: 50.10, image:"https://www.bing.com/th/id/OIP.PBIEHhmO8R0K7SJAkpmFawHaE9?w=242&h=211&c=8&rs=1&qlt=90&o=6&cb=12&dpr=1.3&pid=3.1&rm=2" },
  { _id: "4d5e6f7g", isOrganic: true,  name: "Carrot",      category: { name: "Vegetables" },      price: 40.35, image :"https://www.bing.com/th/id/OIP.SMUqoTYb_lhK5WP_ytwKqQHaHa?w=206&h=211&c=8&rs=1&qlt=90&o=6&cb=12&dpr=1.3&pid=3.1&rm=2" },
  { _id: "5e6f7g8h", isOrganic: true, name: "Cabbage",     category: { name: "Vegetables" },      price: 25.60, image:"https://www.bing.com/th/id/OIP.iKssw-8ssslNsIShUNe4GQHaE8?w=276&h=211&c=8&rs=1&qlt=90&o=6&cb=12&dpr=1.3&pid=3.1&rm=2" },
  { _id: "6f7g8h9i", isOrganic: true,  name: "Cauliflower", category: { name: "Vegetables" },      price: 55.90, image:"https://www.bing.com/th/id/OIP.nhbF6hK9Bz55RWqbdZer6gHaE7?w=265&h=211&c=8&rs=1&qlt=90&o=6&cb=12&dpr=1.3&pid=3.1&rm=2" },
  { _id: "7g8h9i0j", isOrganic: true, name: "Brinjal",     category: { name: "Vegetables" },      price: 35.45, image:"https://www.bing.com/th/id/OIP.gYooydsu-DULip01DISTIAHaEK?w=268&h=211&c=8&rs=1&qlt=90&o=6&cb=12&dpr=1.3&pid=3.1&rm=2" },
  { _id: "8h9i0j1k", isOrganic: true,  name: "Spinach",     category: { name: "Leafy Vegetables" }, price: 28.80, image:"https://www.bing.com/th/id/OIP.vgHmFqBDg2pkEyvkw9bl1wHaHa?w=205&h=211&c=8&rs=1&qlt=90&o=6&cb=12&dpr=1.3&pid=3.1&rm=2" },
  { _id: "9i0j1k2l", isOrganic: true, name: "Lady Finger", category: { name: "Vegetables" },      price: 38.25, image:"https://www.bing.com/th/id/OIP.XrvravyNTlRnG2JqU01kewHaE8?w=276&h=211&c=8&rs=1&qlt=90&o=6&cb=12&dpr=1.3&pid=3.1&rm=2" },
  { _id: "0j1k2l3m", isOrganic: true,  name: "Peas",        category: { name: "Vegetables" },      price: 70.50, image:"https://www.bing.com/th/id/OIP.3MXtqCrXJTpsANR9jEHsmAHaE6?w=254&h=211&c=8&rs=1&qlt=90&o=6&cb=12&dpr=1.3&pid=3.1&rm=2" },
  { _id: "1k2l3m4n", isOrganic: true,  name: "Rice",        category: { name: "Grains" },          price: 65.40, image:"https://www.bing.com/th/id/OIP.0f7YJAAwUeQ8GimojYOJLgHaEJ?w=310&h=211&c=8&rs=1&qlt=90&o=6&cb=12&dpr=1.3&pid=3.1&rm=2" },
  { _id: "2l3m4n5o", isOrganic: true, name: "Wheat",       category: { name: "Grains" },          price: 52.30, image:"https://www.bing.com/th/id/OIP.NAh4IyhEIJTdg53rhiw-kQHaFj?w=247&h=211&c=8&rs=1&qlt=90&o=6&cb=12&dpr=1.3&pid=3.1&rm=2" },
  { _id: "3m4n5o6p", isOrganic: true,  name: "Maize",       category: { name: "Grains" },          price: 48.15, image:"https://www.bing.com/th/id/OIP.lCdeDht__DfxY453eWN0bwHaEo?w=249&h=211&c=8&rs=1&qlt=90&o=6&cb=12&dpr=1.3&pid=3.1&rm=2" },
  { _id: "4n5o6p7q", isOrganic: false, name: "Barley",      category: { name: "Grains" },          price: 46.80, image:"https://www.bing.com/th/id/OIP.cieRGdK6O0z7BB4xZAfZyQHaHa?w=174&h=211&c=8&rs=1&qlt=90&o=6&cb=12&dpr=1.3&pid=3.1&rm=2" },
  { _id: "5o6p7q8r", isOrganic: true,  name: "Sugarcane",   category: { name: "Cash Crops" },      price: 80.25, image:"https://www.bing.com/th/id/OIP.fz85EXtNkce6t7BlGWUbCgHaE8?w=244&h=211&c=8&rs=1&qlt=90&o=6&cb=12&dpr=1.3&pid=3.1&rm=2" },
  { _id: "6p7q8r9s", isOrganic: false, name: "Cotton",      category: { name: "Cash Crops" },      price: 95.60, image:"https://www.bing.com/th/id/OIP.ZKN0o7iH-rNTnCJvigUKxQHaEO?w=239&h=211&c=8&rs=1&qlt=90&o=6&cb=12&dpr=1.3&pid=3.1&rm=2" },
  { _id: "7q8r9s0t", isOrganic: true,  name: "Banana",      category: { name: "Fruits" },          price: 60.35, image:"https://www.bing.com/th/id/OIP.OeOKEyU8sHeSThcUsPKS6QHaF2?w=262&h=211&c=8&rs=1&qlt=90&o=6&cb=12&dpr=1.3&pid=3.1&rm=2" },
  { _id: "8r9s0t1u", isOrganic: false, name: "Apple",       category: { name: "Fruits" },          price: 120.10, image:"https://www.bing.com/th/id/OIP.nKkm0wnm9J-Ko2rny3mAzAHaIo?w=184&h=211&c=8&rs=1&qlt=90&o=6&cb=12&dpr=1.3&pid=3.1&rm=2" },
  { _id: "9s0t1u2v", isOrganic: true,  name: "Mango",       category: { name: "Fruits" },          price: 90.75, image:"https://www.bing.com/th/id/OIP.zbPKD1tYn395bESRngvNvwHaEK?w=269&h=211&c=8&rs=1&qlt=90&o=6&cb=12&dpr=1.3&pid=3.1&rm=2" },
  { _id: "0t1u2v3w", isOrganic: false, name: "Papaya",      category: { name: "Fruits" },          price: 55.20, image:"https://www.bing.com/th/id/OIP.ffQktiWiyLHxI4eMyNXb1wHaEo?w=278&h=211&c=8&rs=1&qlt=90&o=6&cb=12&dpr=1.3&pid=3.1&rm=2" },
  { _id: "0t1u2v3w", isOrganic: false, name: "milk",      category: { name: "Dairy" },          price: 60.00, image:"https://www.bing.com/th/id/OIP.LJxpy2TG5j6WeRUvDhkQAQHaEK?w=288&h=211&c=8&rs=1&qlt=90&o=6&cb=12&dpr=1.3&pid=3.1&rm=2"},
  { _id: "0t1u2v3w", isOrganic: false, name: "grain",      category: { name: "Dry" },          price: 150.00, image:"https://www.bing.com/th/id/OIP.AzXTZ23r5OiamFYefLtx1AHaHa?w=206&h=211&c=8&rs=1&qlt=90&o=6&cb=12&dpr=1.3&pid=3.1&rm=2"}
 
];

const API_URL = import.meta.env.VITE_BACKEND_URL;

export const getProducts = createAsyncThunk(
  "products/getProducts",
  async (params = {}, { rejectWithValue }) => {
    try {
      let url = `${API_URL}/products`;

      if (Object.keys(params).length > 0) {
        const queryParams = new URLSearchParams();
        for (const key in params) {
          if (params[key]) {
            queryParams.append(key, params[key]);
          }
        }
        url += `?${queryParams.toString()}`;
      }

      const { data } = await axios.get(url);
      return data;
    } catch (error) {
      const message =
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message;
      return rejectWithValue(message);
    }
  }
);

export const getProductDetails = createAsyncThunk(
  "products/getProductDetails",
  async (id, { rejectWithValue }) => {
    try {
      // const { data } = await axios.get(`${API_URL}/products/${id}`);
      const filterData = crops.filter((item, index) =>{
        if(item._id === id){
          return item
        }
      })
      console.log(filterData);
      return filterData[0];
    } catch (error) {
      const message =
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message;
      return rejectWithValue(message);
    }
  }
);

export const getFarmerProducts = createAsyncThunk(
  "products/getFarmerProducts",
  async (_, { rejectWithValue, getState }) => {
    try {
      const token = getState().auth.token;

      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      const { data } = await axios.get(`${API_URL}/products/farmer/me`, config);
      return data;
    } catch (error) {
      const message =
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message;
      return rejectWithValue(message);
    }
  }
);

export const createProduct = createAsyncThunk(
  "products/createProduct",
  async (productData, { rejectWithValue, getState }) => {
    try {
      const token = getState().auth.token;

      const config = {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      };

      const { data } = await axios.post(
        `${API_URL}/products`,
        productData,
        config
      );
      return data;
    } catch (error) {
      const message =
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message;
      return rejectWithValue(message);
    }
  }
);

export const updateProduct = createAsyncThunk(
  "products/updateProduct",
  async ({ id, productData }, { rejectWithValue, getState }) => {
    try {
      const token = getState().auth.token;

      const config = {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      };

      const { data } = await axios.put(
        `${API_URL}/products/${id}`,
        productData,
        config
      );
      return data;
    } catch (error) {
      const message =
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message;
      return rejectWithValue(message);
    }
  }
);

export const deleteProduct = createAsyncThunk(
  "products/deleteProduct",
  async (id, { rejectWithValue, getState }) => {
    try {
      const token = getState().auth.token;

      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      await axios.delete(`${API_URL}/products/${id}`, config);
      return id;
    } catch (error) {
      const message =
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message;
      return rejectWithValue(message);
    }
  }
);

const initialState = {
  products: [...crops ],
  product: null,
  farmerProducts: [],
  loading: false,
  error: null,
  success: false,
};

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    clearProductError: (state) => {
      state.error = null;
    },
    resetProductSuccess: (state) => {
      state.success = false;
    },
    clearProductDetails: (state) => {
      state.product = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Get all products
      .addCase(getProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = crops;
      })
      .addCase(getProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Get product details
      .addCase(getProductDetails.pending, (state) => {
        state.loading = false;
        state.error = null;
      })
      .addCase(getProductDetails.fulfilled, (state, action) => {
        state.loading = false;
        // const findDataUni = crops.filter((item, index) =>{
        //   if(item._id){

        //   }
        // })
        state.product = action.payload;
      })
      .addCase(getProductDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Get farmer products
      .addCase(getFarmerProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getFarmerProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.farmerProducts = action.payload;
      })
      .addCase(getFarmerProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Create product
      .addCase(createProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.farmerProducts.push(action.payload.data);
        toast.success("Product created successfully!");
      })
      .addCase(createProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        toast.error(action.payload);
      })
      // Update product
      .addCase(updateProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.farmerProducts = state.farmerProducts.map((product) =>
          product._id === action.payload.data._id
            ? action.payload.data
            : product
        );
        toast.success("Product updated successfully!");
      })
      .addCase(updateProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        toast.error(action.payload);
      })
      // Delete product
      .addCase(deleteProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.farmerProducts = state.farmerProducts.filter(
          (product) => product._id !== action.payload
        );
        toast.success("Product deleted successfully!");
      })
      .addCase(deleteProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        toast.error(action.payload);
      });
  },
});

export const { clearProductError, resetProductSuccess, clearProductDetails } =
  productSlice.actions;

export default productSlice.reducer;
