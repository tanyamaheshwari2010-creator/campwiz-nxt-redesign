import React, { useState } from "react";
import { media as initialMedia } from "./data/media";
import MediaList from "./components/MediaList";

const ITEMS_PER_PAGE = 2; // show 2 media per page

function App() {
  const [mediaItems, setMediaItems] = useState(initialMedia);
  const [currentPage, setCurrentPage] = useState(1);

  const handleRate = (id, rating) => {
    setMediaItems(
      mediaItems.map(m => (m.id === id ? { ...m, rating } : m))
    );
  };

  const handleApprove = (id) => {
    setMediaItems(
      mediaItems.map(m => (m.id === id ? { ...m, status: "approved" } : m))
    );
  };

  const handleReject = (id) => {
    setMediaItems(
      mediaItems.map(m => (m.id === id ? { ...m, status: "rejected" } : m))
    );
  };

  // Pagination
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedMedia = mediaItems.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  const totalPages = Math.ceil(mediaItems.length / ITEMS_PER_PAGE);

  return (
    <div className="min-h-screen bg-gray-400 p-6">
      <h1 className="text-2xl font-bold mb-4">CampWiz NxT Redesign</h1>

      <MediaList
        mediaItems={paginatedMedia}
        onRate={handleRate}
        onApprove={handleApprove}
        onReject={handleReject}
      />

      {/* Pagination */}
      <div className="mt-4 flex space-x-2">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i+1}
            onClick={() => setCurrentPage(i+1)}
            className={`px-3 py-1 rounded ${
              currentPage === i+1 ? "bg-blue-500 text-white" : "bg-gray-200"
            }`}
          >
            {i+1}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;