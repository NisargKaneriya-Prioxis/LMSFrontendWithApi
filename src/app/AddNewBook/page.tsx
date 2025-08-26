"use client";

import { useState } from "react";

export default function AddNewBook() {
    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [isbn, setIsbn] = useState("");
    const [publishedYear, setPublishedYear] = useState("");
    const [loading, setLoading] = useState(false);
  
    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setLoading(true);
  
      const bookData = {
        title,
        author,
        isbn,
        publishedYear: parseInt(publishedYear),
      };
  
      try {
        const response = await fetch("http://localhost:5188/api/Book/InsertBook", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify([bookData]),
        });
  
        if (!response.ok) {
          throw new Error("Failed to add book");
        }
  
        const result = await response.json();
        console.log("Book added successfully:", result);
        alert("Book added successfully!");
      
        setTitle("");
        setAuthor("");
        setIsbn("");
        setPublishedYear("");
      } catch (error) {
        console.error("Error adding book:", error);
      } finally {
        setLoading(false);
      }

      window.location.href = "/";
    };
  



    return (
       //create the form to add the new book
        <div className="py-12 bg-gray-900 min-h-screen flex justify-center items-center">
            <div className="bg-white dark:bg-zinc-900 shadow-lg rounded-2xl p-8 max-w-lg w-full text-center">
                <h2 className="text-2xl font-bold text-black dark:text-white mb-4">
                    Add New Book
                </h2>
                <form className="space-y-4" onSubmit={handleSubmit} >
                    <input
                        type="text"
                        placeholder="Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full px-4 py-2 rounded border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-zinc-800 text-black dark:text-white"
                    />
                    <input
                        type="text"
                        placeholder="Author"
                        value={author}
                        onChange={(e) => setAuthor(e.target.value)}
                        className="w-full px-4 py-2 rounded border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-zinc-800 text-black dark:text-white"
                    />
                    <input
                        type="text"
                        placeholder="ISBN"
                        value={isbn}
                        onChange={(e) => setIsbn(e.target.value)}
                        className="w-full px-4 py-2 rounded border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-zinc-800 text-black dark:text-white"
                    />
                    <input
                        type="text"
                        placeholder="Published Year"
                        value={publishedYear}
                        onChange={(e) => setPublishedYear(e.target.value)}
                        className="w-full px-4 py-2 rounded border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-zinc-800 text-black dark:text-white"
                    />
                    <button
                        type="submit"
                        disabled={loading}
                        className="px-4 py-2 rounded-lg border border-neutral-600 text-neutral-700 bg-white hover:bg-gray-100 transition duration-200 w-full"
                    >
                        Add Book
                    </button>
                </form>
            </div>
        </div>
    )
}