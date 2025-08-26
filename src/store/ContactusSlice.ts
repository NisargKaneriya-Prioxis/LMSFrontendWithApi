import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type Comment = {
    name: string;
    email: string;
    message: string;
};

type CommentState = {
    list: Comment[];
  };


const initialState: CommentState = {
    list: [],
};
const CommentSlice = createSlice({
    name: 'comments',
    initialState,   
    reducers: {
        addComment: (state, action: PayloadAction<Comment>) => {
            state.list.push(action.payload);
        },
        deleteComment: (state, action: PayloadAction<number>) => {
            state.list.splice(action.payload, 1);
        },
        setComments: (state, action: PayloadAction<Comment[]>) => {
            state.list = action.payload;
        },

    },
});
export const { addComment , deleteComment ,  setComments } = CommentSlice.actions;
export default CommentSlice.reducer;