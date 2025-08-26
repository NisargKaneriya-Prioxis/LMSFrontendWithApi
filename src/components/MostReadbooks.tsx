"use client";
import React from "react";
import { StickyScroll } from "./ui/sticky-scroll-reveal";
import Book1 from "../lib/Images/Book1.jpg";
import Book2 from "../lib/Images/Book2.webp";
import Book3 from "../lib/Images/Book3.jpg";
import Book4 from "../lib/Images/Book4.jpg";

const content = [
  {
    title: "21 Lessons for the 21st Century",
    description:
      "Work together in real time with your team, clients, and stakeholders. Collaborate on documents, share ideas, and make decisions quickly. With our platform, you can streamline your workflow and increase productivity.",
    image: Book1, 
  },
  {
    title: "The Midnight Library",
    description:
      "See changes as they happen. With our platform, you can track every modification in real time. No more confusion about the latest version of your project. Say goodbye to the chaos of version control and embrace the simplicity of real-time updates.",
    image: Book2, 
    },
  {
    title: "A Dance with Dragons",
    description:
      "Experience real-time updates and never stress about version control again. Our platform ensures that you're always working on the most recent version of your project, eliminating the need for constant manual updates. Stay in the loop, keep your team aligned, and maintain the flow of your work without any interruptions.",
    image:Book3,
  },
  {
    title: "A Game of Thrones",
    description:
      "Experience real-time updates and never stress about version control again. Our platform ensures that you're always working on the most recent version of your project, eliminating the need for constant manual updates. Stay in the loop, keep your team aligned, and maintain the flow of your work without any interruptions.",
    image: Book4,
  },
];

export default function MostReadBooks() {
  return (
    <div className="w-full py-4">
         <div>
        <div className="text-center">
          <h2 className="text-base text-teal-600 font-semibold tracking-wide uppercase">
            BEST BOOKS
          </h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">
            BEST READ OF ALL TIME
          </p>
        </div>
        <br/>
      </div>
      <StickyScroll content={content} />
    </div>
  );
}
