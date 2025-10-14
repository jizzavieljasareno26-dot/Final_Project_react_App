// venueSlice.js
import { createSlice } from "@reduxjs/toolkit";

export const venueSlice = createSlice({
  name: "venue",
  initialState: [
    {
      img: "https://aceevents.eu/wp-content/uploads/2025/02/boardroom-style-setup.jpg",
      name: "Conference Room (Capacity:15)",
      cost: 3500,
      quantity: 0,
    },
    {
      img: "https://www.coexcenter.com/wp-content/uploads/2018/11/venue-auditorium-1.jpg",
      name: "Auditorium Hall (Capacity:200)",
      cost: 5500,
      quantity: 0,
    },
    {
      img: "https://tse2.mm.bing.net/th/id/OIP.ei_dMQTS7J5nB4XzPoZXDgHaEK?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3",
      name: "Presentation Room (Capacity:50)",
      cost: 700,
      quantity: 0,
    },
    {
      img: "https://assets.regus.com/images/2400/meetingroom/3_454x340.jpg",
      name: "Large Meeting Room (Capacity:10)",
      cost: 900,
      quantity: 0,
    },
    {
      img: "https://tse3.mm.bing.net/th/id/OIP.dKJfgfUac8yVWZOwubnuQQHaFj?cb=12&w=1200&h=900&rs=1&pid=ImgDetMain&o=7&rm=3",
      name: "Small Meeting Room (Capacity:5)",
      cost: 1100,
      quantity: 0,
    },
  
  ],
  reducers: {
   
    incrementQuantity: (state, action) => {
      const { payload: index } = action;
      if (state[index]) {
        if (state[index].name === " Auditorium Hall (Capacity:200)" && state[index].quantity >= 3) {
          return;        }
        state[index].quantity++;
      }
    },
    decrementQuantity: (state, action) => {
      const { payload: index } = action;
      if (state[index] && state[index].quantity > 0) {
        state[index].quantity--;
      }
    },
  },
});

export const { incrementQuantity, decrementQuantity } = venueSlice.actions;
export default venueSlice.reducer;