import { Link } from "react-router-dom";

const variantStyles = {
  primary: "bg-[#0052ff] text-white hover:bg-[#0043d9]",
  secondary: "bg-white text-[#0052ff] border border-[#d9e2ff] hover:bg-[#f6f8ff]",
  ghost: "bg-transparent text-[#0052ff] hover:bg-[#edf2ff]",
};

function Button({ children, to, variant = "primary", className = "", ...props }) {
  const styles = `inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${variantStyles[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={styles}>
        {children}
      </Link>
    );
  }

  return (
    <button className={styles} {...props}>
      {children}
    </button>
  );
}

export default Button;
