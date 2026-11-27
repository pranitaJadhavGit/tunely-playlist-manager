export default function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-20 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div role="dialog" aria-label={title}
        className="max-h-[85vh] w-full max-w-sm overflow-y-auto rounded-3xl border border-white/15 bg-[#2a1012] p-6 text-white shadow-2xl">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-xl font-bold">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Close"
            className="glass h-9 w-9 shrink-0 cursor-pointer rounded-full">✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}