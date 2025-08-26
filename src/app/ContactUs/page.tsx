"use client"
import React, { FormEvent, useEffect, useState } from 'react';
import { useDispatch } from "react-redux";
import {  AppDispatch, store } from "../../store/store";
import { addComment , setComments } from "../../store/ContactusSlice";



export default function ContactUs() {
const dispatch = useDispatch<AppDispatch>();
const [formData, setFormdata] = useState({ name: "", email: "", message: "" });
const [comments, setCommentsState] = useState(store.getState().comments.list);

useEffect(() => {
    const stored = localStorage.getItem("comments");
    if (stored) {
      dispatch(setComments(JSON.parse(stored)));
    }
  }, [dispatch]);

  useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      const state = store.getState().comments.list;
      setCommentsState(state);
      localStorage.setItem("comments", JSON.stringify(state));
    });
    return () => unsubscribe(); 
  }, []);

  const HandleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill all the fields");
      return;
    }
    dispatch(addComment(formData));
    setFormdata({ name: "", email: "", message: "" });
    alert("Message sent successfully");
  };

    return (
        <>
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900">
            <div className="bg-white dark:bg-zinc-900 shadow-lg rounded-2xl p-8 max-w-lg w-full text-center">
            <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
            <p className="text-lg text-white-700 mb-8">We would love to hear from you!</p>
            <form className="w-full max-w-md space-y-6 " onSubmit={HandleSubmit}>
                <input
                    name='name'
                    type="text"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => setFormdata({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                    name='email'
                    type="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={(e) => setFormdata({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <textarea
                    name='message'
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={(e) => setFormdata({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 h-32"
                ></textarea>
                <button
                    type="submit"
                    className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition duration-200"
                >
                    Send Message
                    
                </button>
            </form>
            </div>
        </div>
    </>
    )

}

