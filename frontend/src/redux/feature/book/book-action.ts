"use client";

import { createAsyncThunk } from "@reduxjs/toolkit";
import { RootState } from "@/redux/store";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:9001";
const LIMIT = Number(process.env.NEXT_PUBLIC_PAGE_LIMIT) || 10;
const OFFSET = Number(process.env.NEXT_PUBLIC_PAGE_OFFSET) || 0;

export const getBooks = createAsyncThunk<
    { data: any, totalDocuments: number, message: string, limit: number, offset: number },
    { limit?: number; offset?: number; name?: string, genre?: string },
    { state: RootState }
>(
    "books",
    async (
        {
            limit = LIMIT,
            offset = OFFSET,
            name,
            genre,
        },
        { getState, rejectWithValue }
    ) => {
        try {
            const token = getState().userReducer.token || "";
            let query = `?limit=${limit}&offset=${offset}`;
            if (name && name.trim()) { query += `&name=${name}` }
            if (genre && genre.trim()) { query += `&genre=${genre}` }

            const res = await fetch(
                `${BACKEND_URL}/book${query}`,
                {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: token,
                    },
                }
            );

            const result = await res.json();
            if (!res.ok) {
                throw new Error(result.message);
            }

            return result;
        } catch (error: any) {
            return rejectWithValue(error.message);
        }
    }
);

export const borrowBook = createAsyncThunk<
    { message: string, },
    { book_uuid: string },
    { state: RootState }
>(
    "borrow/book",
    async (
        payload,
        { getState, rejectWithValue }
    ) => {
        try {
            const token = getState().userReducer.token || "";

            const res = await fetch(
                `${BACKEND_URL}/borrow/book`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: token,
                    },
                    body: JSON.stringify(payload)
                }
            );

            const result = await res.json();
            if (!res.ok) {
                throw new Error(result.message);
            }

            return result;
        } catch (error: any) {
            return rejectWithValue(error.message);
        }
    }
);

export const returnBook = createAsyncThunk<
    { message: string, },
    { book_uuid: string },
    { state: RootState }
>(
    "return/book",
    async (
        payload,
        { getState, rejectWithValue }
    ) => {
        try {
            const token = getState().userReducer.token || "";

            const res = await fetch(
                `${BACKEND_URL}/borrow/book/return/${payload.book_uuid}`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: token,
                    },
                }
            );

            const result = await res.json();
            if (!res.ok) {
                throw new Error(result.message);
            }

            return result;
        } catch (error: any) {
            return rejectWithValue(error.message);
        }
    }
);

export const getBorrowedBooks = createAsyncThunk<
    { data: any, totalDocuments: number, message: string, limit: number, offset: number },
    { limit?: number; offset?: number; name?: string, genre?: string },
    { state: RootState }
>(
    "borrowed/books",
    async (
        {
            limit = LIMIT,
            offset = OFFSET,
        },
        { getState, rejectWithValue }
    ) => {
        try {
            const token = getState().userReducer.token || "";
            let query = `?limit=${limit}&offset=${offset}`;

            const res = await fetch(
                `${BACKEND_URL}/borrow/book${query}`,
                {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: token,
                    },
                }
            );

            const result = await res.json();
            if (!res.ok) {
                throw new Error(result.message);
            }

            return result;
        } catch (error: any) {
            return rejectWithValue(error.message);
        }
    }
);

export const getCompletedBooks = createAsyncThunk<
    { data: any, totalDocuments: number, message: string, limit: number, offset: number },
    { limit?: number; offset?: number; name?: string, genre?: string },
    { state: RootState }
>(
    "completed/books",
    async (
        {
            limit = LIMIT,
            offset = OFFSET,
        },
        { getState, rejectWithValue }
    ) => {
        try {
            const token = getState().userReducer.token || "";
            let query = `?limit=${limit}&offset=${offset}`;

            const res = await fetch(
                `${BACKEND_URL}/borrow/book/completed/${query}`,
                {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: token,
                    },
                }
            );

            const result = await res.json();
            if (!res.ok) {
                throw new Error(result.message);
            }

            return result;
        } catch (error: any) {
            return rejectWithValue(error.message);
        }
    }
);