const ErrorBanner = ({ message }) => {
  if (!message) return null;

  return (
    <div className="bg-red-500 text-white p-3 text-center mb-4">
      {message}
    </div>
  );
};

export default ErrorBanner;
