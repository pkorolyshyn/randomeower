export default function GeneratorErrorState({ message }) {
  return (
    <div
      className="my-8 flex min-h-48 items-center justify-center px-5 text-center"
      role="alert"
    >
      <div className="max-w-xl rounded-3xl border border-red-200 bg-red-50 px-6 py-5 font-semibold text-red-800 shadow-sm">
        {message || "Something went wrong. Please try again."}
      </div>
    </div>
  );
}
