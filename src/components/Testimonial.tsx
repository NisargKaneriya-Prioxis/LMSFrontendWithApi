"use client";

import React, { useEffect, useState } from "react";
import { InfiniteMovingCards } from "./ui/infinite-moving-cards";

export function Testimonials() {
  return (
    <div className="h-[40rem] rounded-md flex flex-col antialiased dark:bg-grid-white/[0.05] items-center justify-center relative overflow-hidden">
        <div>
        <div className="text-center">
          <h2 className="text-base text-teal-600 font-semibold tracking-wide uppercase">
           Readers Review
          </h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">
            Testimonial
          </p>
        </div>
      </div>
      <br/>
      <InfiniteMovingCards
        items={testimonials}
        direction="right"
        speed="slow"
      />
    </div>
  );
}

const testimonials = [
    {
      quote:
        "The Library Management System has completely transformed how we handle book records. It’s easy to use, efficient, and saves us so much time compared to manual tracking.",
      name: "Priya Sharma",
      title: "Librarian, City Central Library",
    },
    {
      quote:
        "I love how quickly I can search, issue, and return books. The reminder system for due dates ensures that students never miss their deadlines. A real game-changer for our institution.",
      name: "Rahul Mehta",
      title: "Student, Engineering College",
    },
    {
      quote:
        "As an administrator, I can finally keep track of all library activities in one place. The system provides detailed reports and makes inventory management effortless.",
      name: "Ananya Gupta",
      title: "Library Administrator",
    },
    {
      quote:
        "Earlier, we struggled with misplaced records and manual logbooks. Now everything is digitized and accessible in seconds. It has improved both staff productivity and user satisfaction.",
      name: "Arjun Patel",
      title: "Library Staff",
    },
    {
      quote:
        "The online catalog and book request features are fantastic. Students can check availability before even coming to the library, which saves everyone a lot of time.",
      name: "Neha Verma",
      title: "Professor, Literature Department",
    },
  ];
  