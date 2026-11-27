const styles = {
  primary: 'grad hover:brightness-110',
  secondary: 'glass text-white hover:bg-white/20',
  danger: 'glass text-rose-300 hover:bg-rose-500/20',
};

export default function Button({ variant = 'primary', type = 'button', className = '', ...props }) {
  return (
    <button type={type}
      className={`cursor-pointer rounded-full px-4 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-40 ${styles[variant]} ${className}`}
      {...props} />
  );
}