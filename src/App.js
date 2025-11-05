import React, { useState } from "react";

export default function BookFinder() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);

  const searchBooks = async () => {
    const res = await fetch(
      `https://www.googleapis.com/books/v1/volumes?q=${query}`
    );
    const data = await res.json();
    setBooks(data.items || []);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 p-6">
      <h1 className="text-4xl font-bold text-center mb-8 text-blue-800">
        📚 Book Finder
      </h1>

      <div className="flex justify-center mb-8">
        <input
          className="w-1/2 p-3 rounded-l-xl border"
          type="text"
          placeholder="Search by title, author, or keyword..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button
          onClick={searchBooks}
          className="bg-blue-600 text-white px-6 py-3 rounded-r-xl hover:bg-blue-700"
        >
          Search
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {books.map((book) => {
          const info = book.volumeInfo;
          return (
            <div
              key={book.id}
              className="bg-white shadow-lg rounded-2xl p-4 hover:scale-105 transition"
            >
              <img
                src={
                  info.imageLinks?.thumbnail ||
                  "https://via.placeholder.com/150"
                }
                alt={info.title}
                className="w-full h-64 object-cover rounded-xl mb-4"
              />
              <h2 className="text-lg font-semibold">{info.title}</h2>
              <p className="text-sm text-gray-700 mb-2">
                {info.authors ? info.authors.join(", ") : "Unknown Author"}
              </p>
              <p className="text-sm text-gray-500 line-clamp-3">
                {info.description || "No description available."}
              </p>
              <a
                href={info.infoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-3 bg-blue-500 text-white px-3 py-1 rounded-xl text-sm hover:bg-blue-600"
              >
                View More
              </a>
            </div>
          );
        })}
      </div>
    </div>
  );
}
