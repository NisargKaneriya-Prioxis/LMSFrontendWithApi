
"use client";

import { useState } from "react";

function Counter({ initialValue = 0 }) {
  const [count, setCount] = useState(initialValue);

  return (

   <>
   
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white">
    
      <div className="bg-white/10 backdrop-blur-md p-10 rounded-2xl shadow-xl text-center">
        <h2 className="text-4xl font-bold mb-6">Counter: {count}</h2>

        <div className="flex gap-6">
          <button
            onClick={() => setCount(count + 1)}
            className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl shadow-lg transition transform hover:scale-105"
          >
            Increment
          </button>

          <button
            onClick={() => setCount(count - 1)}
            className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl shadow-lg transition transform hover:scale-105"
          >
            Decrement
          </button>
        </div>
      </div>
    </div>

   
   </>
     );
}

export default Counter;
