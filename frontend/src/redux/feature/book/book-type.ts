export interface BookState {
    books:any;
    booksTotalDocuments: number;
    borrowedBooks:any;
    borrowedBooksTotalDocuments: number;
    completedBooks:any;
    completedBooksTotalDocuments: number;
    loading: boolean;
    error: string | null;
}