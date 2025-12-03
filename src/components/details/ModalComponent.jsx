export default function Modal({ show, onClose, children }) {
  if (!show) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      onClick={handleBackdropClick}
      className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 opacity-0 animate-fadeIn"
    >
      <div className="relative !max-w-3xl max-h-[80vh] bg-white p-6 rounded-3xl shadow-xl w-full scale-95 opacity-0 animate-zoomIn overflow-y-auto">
        {/* ❌ Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 left-5 text-gray-500 hover:text-black transition"
        >
          ✕
        </button>

        {/* Scrollable content */}
        <div className="overflow-y-auto max-h-[70vh] p-4">{children}</div>
      </div>
    </div>
  );
}
