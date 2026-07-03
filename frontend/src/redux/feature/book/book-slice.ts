"use client";

import { createSlice } from "@reduxjs/toolkit";
import { getBooks, getBorrowedBooks ,getCompletedBooks} from "./book-action";
import { BookState } from "./book-type";

const initialState: BookState = {
    books: [],
    booksTotalDocuments: 0,
    borrowedBooks: [],
    borrowedBooksTotalDocuments: 0,
    completedBooks: [],
    completedBooksTotalDocuments: 0,
    loading: false,
    error: null,
};

const bookSlice = createSlice({
    name: "book",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getBooks.pending, (state) => {
                state.loading = true;
            })
            .addCase(getBooks.fulfilled, (state, action) => {
                state.loading = false;

                if (action.payload.offset === 0) {
                    state.books = action.payload.data;
                } else {
                    const mergedBooks = [
                        ...state.books,
                        ...action.payload.data,
                    ];
                    state.books = Array.from(new Map(mergedBooks.map((book) => [book.uuid, book])).values());
                }

                state.booksTotalDocuments = action.payload.totalDocuments;
                state.error = null;
            })
            .addCase(getBooks.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            .addCase(getBorrowedBooks.pending, (state) => {
                state.loading = true;
            })
            .addCase(getBorrowedBooks.fulfilled, (state, action) => {
                state.loading = false;

                if (action.payload.offset === 0) {
                    state.borrowedBooks = action.payload.data;
                } else {
                    const mergedBooks = [
                        ...state.borrowedBooks,
                        ...action.payload.data,
                    ];
                    state.borrowedBooks = Array.from(new Map(mergedBooks.map((book) => [book.uuid, book])).values());
                }

                state.borrowedBooksTotalDocuments = action.payload.totalDocuments;
                state.error = null;
            })
            .addCase(getBorrowedBooks.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            .addCase(getCompletedBooks.pending, (state) => {
                state.loading = true;
            })
            .addCase(getCompletedBooks.fulfilled, (state, action) => {
                state.loading = false;

                if (action.payload.offset === 0) {
                    state.completedBooks = action.payload.data;
                } else {
                    const mergedBooks = [
                        ...state.completedBooks,
                        ...action.payload.data,
                    ];
                    state.completedBooks = Array.from(new Map(mergedBooks.map((book) => [book.uuid, book])).values());
                }

                state.completedBooksTotalDocuments = action.payload.totalDocuments;
                state.error = null;
            })
            .addCase(getCompletedBooks.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
    },
});

export const { } = bookSlice.actions;
export default bookSlice.reducer;