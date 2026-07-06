import React from 'react'
import { useState } from 'react';

const App = () => {

  const [heading, setheading] = useState('');
  const [notes, setnotes] = useState('');
  const [task, settask] = useState([])

  const SubmitHandler = (e)=>{
    e.preventDefault();

    const copyTask = [...task];
    copyTask.push({heading,notes});
    settask(copyTask);
    console.log(task);

    setheading('');
    setnotes('');
  }


  return (
    <>
  <div className="min-h-screen bg-gradient-to-br from-slate-100 via-gray-100 to-slate-200 p-6 flex flex-col lg:flex-row gap-8">

    {/* Form Section */}
    <div className="w-full lg:w-[35%] flex flex-col items-center">

      <h1 className="text-3xl font-bold text-slate-800 mb-6">
        ✍️ Add a New Note
      </h1>

      <form
        onSubmit={(e) => {
          SubmitHandler(e);
        }}
        className="relative w-full flex justify-center"
      >

        <div
          className="w-full max-w-sm bg-white rounded-3xl shadow-2xl border border-gray-200 p-6 flex flex-col gap-5"
        >
           {/* Heading Input */}
          <input
            value={heading}
            onChange={(e) => {
              setheading(e.target.value);
            }}
            className="w-full text-2xl font-semibold outline-none bg-transparent placeholder:text-gray-400 border-b border-gray-200 pb-2"
            placeholder="Enter Note Title"
          />
           {/* Text Area Input */}
          <textarea
            value={notes}
            onChange={(e) => {
              setnotes(e.target.value);
            }}
            className="w-full h-52 resize-none outline-none bg-gray-50 rounded-xl p-4 text-gray-700 placeholder:text-gray-400"
            placeholder="Write your note here..."
          />

          <button
            className="w-full py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-all duration-300 cursor-pointer shadow-lg"
          >
            Add Note
          </button>

        </div>

      </form>

    </div>

    {/* Notes Section */}
   {/* Notes Section */}
<div className="flex-1 bg-white rounded-3xl shadow-xl border border-gray-200 p-8">

  <h1 className="text-3xl font-bold text-slate-800 mb-8">
    📒 Your Recent Notes
  </h1>

  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

    {task.map((e, idx) => (
      <div
        key={idx}
        className="bg-gradient-to-br from-yellow-100 to-amber-200 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
      >
        <div className="bg-amber-300 rounded-t-2xl px-5 py-3">
          <h2 className="text-xl font-bold text-gray-800 break-words">
            {e.heading}
          </h2>
        </div>

        <div className="p-5">
          <p className="text-gray-700 whitespace-pre-wrap break-words leading-7">
            {e.notes}
          </p>
        </div>
      </div>
    ))}

  </div>

</div>

  </div>
    </>
  )
}

export default App