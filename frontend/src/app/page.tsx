"use client"

import { useAppDispatch, useAppSelector } from "@/redux/hooks.ts"
import { Box, Typography, CircularProgress, Card, CardContent, Button } from "@mui/material"
import { RootState } from "@/redux/store";
import styles from "./home.module.css";
import { useEffect, useState } from "react";
import { getBooks, borrowBook, returnBook, getBorrowedBooks, getCompletedBooks } from '../redux/feature/book/book-action';
import InfiniteScroll from "react-infinite-scroll-component";
import { enqueueSnackbar } from "notistack";
import Image from "next/image";
import { UserRoleEnum } from "../redux/feature/user/user.role";

export default function Home() {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state: RootState) => state.userReducer);
  const { books, booksTotalDocuments, borrowedBooks, borrowedBooksTotalDocuments, completedBooks, completedBooksTotalDocuments } = useAppSelector((state: RootState) => state.bookReducer);
  const limit = Number(process.env.NEXT_PUBLIC_PAGE_LIMIT) || 10;
  const [booksOffset, setBooksOffset] = useState(Number(process.env.NEXT_PUBLIC_PAGE_OFFSET) || 0);
  const [borrowedBooksOffset, setBorrowedBooksOffset] = useState(Number(process.env.NEXT_PUBLIC_PAGE_OFFSET) || 0);
  const [completedBooksOffset, setCompletedBooksOffset] = useState(Number(process.env.NEXT_PUBLIC_PAGE_OFFSET) || 0);

  useEffect(() => {
    dispatch(getBooks({}));
    dispatch(getBorrowedBooks({}));
    dispatch(getCompletedBooks({}));
  }, []);

  const fetchBooks = async () => {
    try {
      const newOffset = booksOffset + limit;
      setBooksOffset(newOffset);
      await dispatch(getBooks({ limit, offset: newOffset, })).unwrap();
    } catch (error: any) {
      enqueueSnackbar(error, { variant: "error" });
      console.log(error);
    }
  };

  const fetchBorrowedBooks = async () => {
    try {
      const newOffset = borrowedBooksOffset + limit;
      setBorrowedBooksOffset(newOffset);
      await dispatch(getBorrowedBooks({ limit, offset: newOffset, })).unwrap();
    } catch (error: any) {
      enqueueSnackbar(error, { variant: "error" });
      console.log(error);
    }
  };

  const fetchCompletedBooks = async () => {
    try {
      const newOffset = completedBooksOffset + limit;
      setCompletedBooksOffset(newOffset);
      await dispatch(getCompletedBooks({ limit, offset: newOffset, })).unwrap();
    } catch (error: any) {
      enqueueSnackbar(error, { variant: "error" });
      console.log(error);
    }
  };

  const handleBorrowBook = async (book_uuid: string) => {
    try {
      await dispatch(borrowBook({ book_uuid: book_uuid })).unwrap();
      enqueueSnackbar("Book Borrowed Success", { variant: "info" });
      dispatch(getBooks({}));
      dispatch(getBorrowedBooks({}));
      dispatch(getCompletedBooks({}));
    } catch (error: any) {
      enqueueSnackbar(error, { variant: "error" });
      console.log(error);
    }
  };

  const handleReturnBook = async (book_uuid: string) => {
    try {
      await dispatch(returnBook({ book_uuid: book_uuid })).unwrap();
      enqueueSnackbar("Book Retuned Success", { variant: "info" });
      dispatch(getBooks({}));
      dispatch(getBorrowedBooks({}));
      dispatch(getCompletedBooks({}));
    } catch (error: any) {
      enqueueSnackbar(error, { variant: "error" });
      console.log(error);
    }
  };

  return (
    <Box className={styles.container}>
      <Box>
        <Typography>UserName - {user?.username}</Typography>
        <Typography>Email - {user?.email}</Typography>
        <Typography>Role - {user?.role}</Typography>
      </Box>

      <Box className={styles.scrollboxesWrapper}>
        <Box id="scrollableDiv" className={styles.scrollWrapper}>
          <InfiniteScroll
            dataLength={books?.length || 0}
            next={fetchBooks}
            hasMore={books?.length < booksTotalDocuments}
            loader={<Box className={styles.loader}><CircularProgress size={30} /></Box>}
            endMessage={<Typography className={styles.endMessage}>Yay! You have seen it all</Typography>}
            scrollableTarget="scrollableDiv"
          >
            <Typography>Books</Typography>
            <Box className={styles.bookWrapper}>
              {
                books && books.map((book: any) => {
                  return (
                    <Card
                      key={book.uuid}
                      className={styles.card}
                    >
                      <CardContent className={styles.cardContent}>
                        <Typography>Title: {book.title}</Typography>
                        <Typography>Total Available Copies: {book.total_available_copies}</Typography>
                        <Typography>Genre: {book.genre.title}</Typography>
                        <Image
                          src={book.cover_image}
                          width={10}
                          height={10}
                          alt="cover_image"
                          className={styles.cover_image} />
                      </CardContent>
                      {
                        user && user.role === UserRoleEnum.USER &&
                        <Button onClick={() => { handleBorrowBook(book.uuid) }}>
                          Borrow Book
                        </Button>
                      }
                    </Card>
                  );
                })
              }
            </Box >
          </InfiniteScroll>
        </Box>

        <Box id="scrollableDiv" className={styles.scrollWrapper}>
          <InfiniteScroll
            dataLength={borrowedBooks?.length || 0}
            next={fetchBorrowedBooks}
            hasMore={borrowedBooks?.length < borrowedBooksTotalDocuments}
            loader={<Box className={styles.loader}><CircularProgress size={30} /></Box>}
            endMessage={<Typography className={styles.endMessage}>Yay! You have seen it all</Typography>}
            scrollableTarget="scrollableDiv"
          >
            <Box className={styles.bookWrapper}>
              <Typography>Borrowed Books</Typography>
              {
                borrowedBooks && borrowedBooks.map((book: any) => {
                  return (
                    <Card
                      key={book.book.uuid}
                      className={styles.card}
                    >
                      <CardContent className={styles.cardContent}>
                        <Typography>{book.book.title}</Typography>
                        <Image
                          src={book.book.cover_image}
                          width={10}
                          height={10}
                          alt="image"
                          className={styles.cover_image} />
                      </CardContent>
                      {
                        user && user.role === UserRoleEnum.USER &&
                        <Button onClick={() => { handleReturnBook(book.uuid) }}>
                          Return Book
                        </Button>
                      }
                    </Card>
                  );
                })
              }
            </Box >
          </InfiniteScroll>
        </Box>

        <Box id="scrollableDiv" className={styles.scrollWrapper}>
          <InfiniteScroll
            dataLength={completedBooks?.length || 0}
            next={fetchCompletedBooks}
            hasMore={completedBooks?.length < completedBooksTotalDocuments}
            loader={<Box className={styles.loader}><CircularProgress size={30} /></Box>}
            endMessage={<Typography className={styles.endMessage}>Yay! You have seen it all</Typography>}
            scrollableTarget="scrollableDiv"
          >
            <Box className={styles.bookWrapper}>
              <Typography>Completed Books</Typography>
              {
                completedBooks && completedBooks.map((book: any) => {
                  return (
                    <Card
                      key={book.book.uuid}
                      className={styles.card}
                    >
                      <CardContent className={styles.cardContent}>
                        <Typography>{book.book.title}</Typography>
                        <Image
                          src={book.book.cover_image}
                          width={10}
                          height={10}
                          alt="image"
                          className={styles.cover_image} />
                      </CardContent>
                    </Card>
                  );
                })
              }
            </Box >
          </InfiniteScroll>
        </Box>
      </Box>
    </Box>
  )
}