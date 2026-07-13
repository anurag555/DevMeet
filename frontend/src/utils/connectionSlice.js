import { createSlice } from "@reduxjs/toolkit";
const connectionSlice=createSlice({
    name :'connection',
    initialState:[],
    reducers:{
        addConnections:(state,action)=>action.payload,
        removeConnection: (state,action ) => {
      return state.filter((connection) =>
          connection._id !==
          action.payload
      );
    },
        removeConnections:()=>[],
    },
});

export const { addConnections,removeConnection, removeConnections } =
  connectionSlice.actions;
export default connectionSlice.reducer;