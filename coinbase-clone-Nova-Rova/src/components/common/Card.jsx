function Card({ children, className = "" }) {
  return (
    <article className={`rounded-2xl border border-[#e9edf5] bg-white p-5 shadow-sm ${className}`}>
      {children}
    </article>
  );
}

export default Card;
