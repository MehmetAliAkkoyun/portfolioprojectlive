export default function Container({ children, className = "" }) {
  return (
    <div className={`mx-auto max-w-275 px-6 lg:px-20 ${className}`}>
      {children}
    </div>
  );
}
