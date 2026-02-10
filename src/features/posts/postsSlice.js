import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchPosts = createAsyncThunk(
    'posts/fetchPosts',
    async () => {
        const response = await fetch('https://www.reddit.com/r/popular.json');
        const data = await response.json();
        return data.data.children;
    }
);

const postsSlice = createSlice({
    name: 'posts',
    initialState: {
        posts: [],
        status: 'idle',
        error: null,
    },
    reducers: {
        upvote: (state, action) => {
            const post = state.posts.find(p => p.data.id === action.payload);
            if (post) post.votes += 1;
        },
        downvote: (state, action) => {
            const post = state.posts.find(p => p.data.id === action.payload);
            if (post) post.votes -= 1;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchPosts.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchPosts.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.posts = action.payload.map(post => ({
                    ...post,
                    votes: post.data.ups,
                })     
                )
            })
            .addCase(fetchPosts.rejected, (state) => {
                state.status = 'failed';
            });
    },
})

export const { upvote, downvote } = postsSlice.actions;

export default postsSlice.reducer;