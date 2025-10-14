    import { createSlice } from "@reduxjs/toolkit";

export const avSlice = createSlice({
  name: "av",
  initialState: [
        {
        img: "https://cdn.mos.cms.futurecdn.net/5VCjBpA4ZyuLLqdWPaUGE5-1200-80.jpg",
        name: "Projectors",
        cost: 200,
        quantity: 0,
    },
    {
        img: "https://th.bing.com/th/id/OIP.myWHRHeiD9nAl4LjCq-gRgHaFC?w=288&h=196&c=7&r=0&o=7&cb=12&dpr=1.3&pid=1.7&rm=3",
        name: "Speaker",
        cost: 35,
        quantity: 0,
    },
    {
        img: "https://tse4.mm.bing.net/th/id/OIP.5Tm-xlPQfYpAwReKbZYkxgHaEK?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3",
        name: "Microphones",
        cost: 45,
        quantity: 0,
    },
    {
        img: "https://tse1.mm.bing.net/th/id/OIP.kldXngZWh4hh0g-NwkmArgHaF1?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3",
        name: "Whiteboards",
        cost: 80,
        quantity: 0,
    },

    {
        img: "https://images.examples.com/wp-content/uploads/2018/05/Yellow-Caution-Signs-Example.jpg",
        name: "Signage",
        cost: 80,
        quantity: 0,
    },

  ],


  reducers: {
    incrementAvQuantity: (state, action) => {
        const item = state[action.payload];
        if (item) {
            item.quantity++;
        }
    },
    decrementAvQuantity: (state, action) => {
        const item = state[action.payload];
        if (item && item.quantity > 0) {
            item.quantity--;
        }
    },
  },
});

export const { incrementAvQuantity, decrementAvQuantity } = avSlice.actions;

export default avSlice.reducer;