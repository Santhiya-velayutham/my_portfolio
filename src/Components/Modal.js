import React from "react";

function Modal({ isOpen, onClose, title, content }) {
  if (!isOpen) return null; // Don't render if modal is closed

  const renderContent = () => {
    if (Array.isArray(content)) {
      return (
        <ul className="list-disc list-inside space-y-2">
          {content.map((point, idx) => (
            <li key={idx} className="text-gray-700">
              {point}
            </li>
          ))}
        </ul>
      );
    } else {
      // If content is just a string
      return <p className="text-gray-700 whitespace-pre-line">{content}</p>;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-lg p-6 w-11/12 max-w-md">
        <h3 className="text-xl font-semibold mb-4">{title}</h3>
        {renderContent()}
        <button
          onClick={onClose}
          className="mt-6 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default Modal;