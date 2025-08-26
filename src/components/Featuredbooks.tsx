"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { BackgroundGradient } from "./ui/background-gradient";

interface Book {
  title: string;
  bookSid: string;
  author: string;
  isbn: string;
  publishedYear: number;
  borrowedStatus: number;
  status: number;
}

export default function FeaturedBooks() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await fetch("http://localhost:5188/api/Book/dynamicgetall");
        const data = await res.json();

        console.log("API response:", data);

        if (data?.result && Array.isArray(data.result)) {
          setBooks(data.result); 
        } else {
          setBooks([]);
        }
      } catch (error) {
        console.error("Error fetching books:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  if (loading) {
    return <p className="text-center mt-10">Loading books...</p>;
  }

  const displayedBooks = books.slice(0, 6);
  return (
    <div className="py-12 bg-gray-900 w-full">
      <div className="text-center">
        <h2 className="text-base text-teal-600 font-semibold tracking-wide uppercase">
          All BOOKS
        </h2>
        <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">
          READ With the Best
        </p>
      </div>

      <div className="mt-10 mx-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
          {displayedBooks.map((book) => (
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
        </div>
      </div>

      <div className="mt-20 text-center">
        <Link
          href={"/AllBooks"}  
          className="m-4 px-4 py-2 rounded border border-neutral-600 text-neutral-700 bg-white hover:bg-gray-100 transition duration-200"
        >
          View All Books
        </Link>

        <Link
          href={"/AddNewBook"}
          className="m-4 px-4 py-2 rounded border border-neutral-600 text-neutral-700 bg-white hover:bg-gray-100 transition duration-200"
        >
          + Add New Book
        </Link>
      </div>
    </div> 
  );
}
 