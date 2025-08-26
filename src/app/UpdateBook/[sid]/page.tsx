"use client";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";

export default function UpdateBook() {
  const router = useRouter();
  const { sid } = useParams(); 
  const [book, setBook] = useState({
    title: "",
    author: "",
    isbn: "",
    publishedYear: "",
    borrowedstatus:1,
    status: 4,
  });

  useEffect(() => {
    if (sid) {
      fetch(`http://localhost:5188/api/Book/dynamic/${sid}`)
        .then((res) => res.json())
        .then((data) => {
          setBook({
            title: data.title,
            author: data.author,
            isbn: data.isbn,
            publishedYear: data.publishedYear,
            borrowedstatus: 1,
            status: 4,
          });
        });
    }
  }, [sid]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch(`http://localhost:5188/api/Book/updateBook/${sid}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(book),
    });
    router.push("/");
  };

  return (
    <div className="py-12 bg-gray-900 min-h-screen flex justify-center items-center">
      <div className="bg-white dark:bg-zinc-900 shadow-lg rounded-2xl p-8 max-w-lg w-full text-center">
        <h2 className="text-2xl font-bold text-black dark:text-white mb-4">
          Update Book
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="title"
            value={book.title}
            onChange={handleChange}
            placeholder="Title"
            className="w-full p-2 border rounded"
          />
          <input
            type="text"
            name="author"
            value={book.author}
            onChange={handleChange}
            placeholder="Author"
            className="w-full p-2 border rounded"
          />
          <input
            type="text"
            name="isbn"
            value={book.isbn}
            onChange={handleChange}
            placeholder="ISBN"
            className="w-full p-2 border rounded"
          />
          <input
            type="number"
            name="publishedYear"
            value={book.publishedYear}
            onChange={handleChange}
            placeholder="Published Year"
            className="w-full p-2 border rounded"
          />
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
          >
            Update
          </button>
        </form>
      </div>
    </div>
  );
}
