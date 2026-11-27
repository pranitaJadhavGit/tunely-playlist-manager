export default function Input({ className = '', ...props }) {
  return (
    <input {...props}
      className={`glass w-full rounded-full px-5 py-3 text-white outline-none focus:ring-2 focus:ring-rose-500 ${className}`} />
  );
}