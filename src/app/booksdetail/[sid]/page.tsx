"use client";
import { useParams } from "next/navigation";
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
function handledelete(sid: string) {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this book?"
  );

  if (!confirmDelete) return;

  fetch(`http://localhost:5188/api/Book/dynamicdelete/${sid}`, {
    method: "DELETE",
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      alert("Book deleted successfully!");
      window.location.href = "/";
    })
    .catch((error) => {
      console.error("Error deleting book:", error);
      alert("Failed to delete book.");
    });
}



export default function booksdetail() {
  const { sid } = useParams();
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);



  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await fetch(`http://localhost:5188/api/Book/dynamic/${sid}`);
        const data = await response.json();

        if (data) {
          setBooks([data]);
        } else {
          setBooks([]);
        }
      } catch (error) {
        console.error("Error fetching book details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  },[sid]);
  if (loading) {
    return <p className="text-center mt-10">Loading book details...</p>;
  }
  if (books.length === 0) {
    return (
      <div className="flex items-center justify-center h-screen text-white text-xl">
        Book not found!
      </div>
    );
  }
  

  return (
    <div className="py-12 bg-gray-900 min-h-screen flex justify-center items-center">
      <div className="bg-white dark:bg-zinc-900 shadow-lg rounded-2xl p-8 max-w-lg w-full text-center">
        <h2 className="text-2xl font-bold text-black dark:text-white mb-4">
          {books[0].title}
        </h2>
        <p className="text-lg text-neutral-700 dark:text-neutral-300 mb-2">
          <span className="font-semibold">Author:</span> {books[0].author}
        </p>
        <p className="text-lg text-neutral-700 dark:text-neutral-300 mb-2">
          <span className="font-semibold">ISBN:</span> {books[0].isbn}
        </p>
        <p className="text-lg text-neutral-700 dark:text-neutral-300 mb-2">
          <span className="font-semibold">Published Year:</span>{" "}
          {books[0].publishedYear}
        </p>
        <p className="text-lg text-neutral-700 dark:text-neutral-300 mb-4">
          <span className="font-semibold">Status:</span>{" "}
          {books[0].borrowedStatus === 1 ? "Borrowed" : "Available"}
        </p>

        <a
          href="/AllBooks"
          className="mx-2 px-2 py-2 rounded-lg border border-neutral-600 text-neutral-700 bg-white hover:bg-gray-100 transition duration-200"
        >
          Back to Book List
        </a>

        <a

          href={`/UpdateBook/${books[0].bookSid}`}
          className="mx-2 px-2 py-2 rounded-lg border border-neutral-600 text-neutral-700 bg-white hover:bg-green-300 transition duration-200"
        >
          Update Book
        </a>

        <a
          onClick={() => handledelete(books[0].bookSid)}
          className="mx-2 px-2 py-2 rounded-lg border border-neutral-600 text-neutral-700 bg-white hover:bg-red-300 transition duration-200 "
        >
          Delete Book
        </a>
      </div>
    </div>
  );
}