"use client";
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../../store/store";
import { deleteComment } from "@/store/ContactusSlice";

export default function ContactList() {
  const dispatch = useDispatch<AppDispatch>();
  const comments = useSelector((state: RootState) => state.comments.list);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800 px-4">
      <div className="w-full max-w-3xl p-8 rounded-2xl bg-gray-800 shadow-2xl">
        <h2 className="text-4xl font-extrabold mb-8 text-center text-white">
          User Contacts
        </h2>

        {comments.length === 0 ? (
          <p className="text-gray-400 text-center text-lg">
            No Contact yet. Be the first to Contact Us!
          </p>
        ) : (
          <ul className="space-y-6">
            {comments.map((comment, index) => (
              <li
  key={index}
  className="bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl hover:scale-[1.01] transform transition-all duration-300"
>
  <div className="flex justify-between items-start p-6 space-x-4">
    <div className="space-y-3 flex-grow">
      <p className="text-white text-lg font-semibold">
        <span className="text-gray-400 font-medium">Name :</span> {comment.name}
      </p>
      <p className="text-gray-300 text-sm">
        <span className="text-gray-400 font-medium">Email :</span> {comment.email}
      </p>
      <p className="text-gray-300">
        <span className="text-gray-400 font-medium">Message :</span> {comment.message}
      </p>
    </div>
    <button
      onClick={() => dispatch(deleteComment(index))}
      className="top-4 right-4 bg-red-500 hover:bg-red-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition duration-300 shadow-md"
    >
      Delete
    </button>
  </div>
</li>

            ))}
          </ul>
        )}
      </div>
    </div>
  );
}