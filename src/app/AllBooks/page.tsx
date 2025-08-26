"use client";
import Link from "next/link";
import { BackgroundGradient } from "../../components/ui/background-gradient";
import { useEffect, useState } from "react";

interface Book {
  title: string;
  bookSid: string;
  author: string;
  isbn: string;
  publishedYear: number;
  borrowedStatus: number;
  status: number;
}

interface ApiResponse {
  meta: {
    page: number;
    page_size: number;
    total_results: number;
    total_page_num: number;
    next_page_exists: boolean;
  };
  result: Book[];
}

export default function AllBooks() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [sortColumn, setSortColumn] = useState("title");
  const [sortOrder, setSortOrder] = useState("asc");

  const fetchBooks = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        Page: currentPage.toString(),
        PageSize: pageSize.toString(),
        SearchText: search || "%",
        SortColumn: sortColumn,
        SortOrder: sortOrder,
  
      });

      const res = await fetch(
        `http://localhost:5188/api/Book/dynamicgetall?${params}`
      );

      const data: ApiResponse = await res.json();
      setBooks(data.result || []);
      setTotalPages(data.meta?.total_page_num || 1);
    } catch (err) {
      console.error("Error fetching books:", err);
      setBooks([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, [currentPage, sortColumn, sortOrder]);

  if (loading) return <p className="text-center mt-10">Loading books...</p>;

  return (
    <div className="py-12 bg-gray-900 w-full pt-40">
      <div className="text-center">
        <h2 className="text-base text-teal-600 font-semibold tracking-wide uppercase">
          All BOOKS
        </h2>
        <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">
          Explore Our Library
        </p>
      </div>


      <div className="m-10 flex flex-col items-center gap-4 mb-6">
        <div className="flex flex-wrap items-center justify-center gap-3">

          <input
            type="text"
            placeholder="Search by title, author, ISBN"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-4 py-2 rounded-lg border border-gray-300 w-72 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button
            onClick={() => {
              setCurrentPage(1);
              fetchBooks();
            }}
            className="bg-blue-500 text-white px-5 py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Search
          </button>
          
          <select
            value={sortColumn}
            onChange={(e) => setSortColumn(e.target.value)}
            className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="title">Title</option>
            <option value="author">Author</option>
            <option value="isbn">ISBN</option>
            <option value="publishedYear">Published Year</option>
          </select>

          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </div>
      </div>

      <div className="mt-10 mx-8">
      {books.length === 0 && !loading ? (
    <p className="text-center text-white text-lg">No books found.</p>
  ) 
     :(   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
          {books.map((book) => (
            <div key={book.bookSid} className="flex justify-center">
              <BackgroundGradient className="flex flex-col rounded-[22px] bg-white dark:bg-zinc-900 overflow-hidden max-w-sm w-72 h-50">
                <div className="p-4 sm:p-6 flex flex-col items-center text-center flex-grow">
                  <p className="text-lg sm:text-xl text-black mt-4 mb-2 dark:text-neutral-200">
                    Title : {book.title}
                  </p>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 flex-grow">
                    Author : {book.author}
                  </p>
                  <Link
                    href={`/booksdetail/${book.bookSid}`}
                    className="px-4 py-2 rounded border border-neutral-600 text-neutral-700 bg-white hover:bg-gray-100 transition duration-200"
                  >
                    More Detail
                  </Link>
                </div>
              </BackgroundGradient>
            </div>
          ))}
        </div>)}
      </div>

      <div className="flex justify-center mt-6 gap-2">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((prev) => prev - 1)}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50 text-black"
        >
          Previous
        </button>

        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i + 1}
            onClick={() => setCurrentPage(i + 1)}
            className={`px-3 py-1 rounded ${currentPage === i + 1 ? "bg-teal-600 text-white" : "bg-gray-200"
              }`}
          >
            {i + 1}
          </button>
        ))}

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((prev) => prev + 1)}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50 text-black"
        >
          Next
        </button>
      </div>
    </div>
  );
}
