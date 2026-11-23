import React from "react";

const NotFoundPage = () => {
  return (
    <section className="flex items-center justify-center bg-muted h-screen">
      <div className="flex flex-col items-center justify-center text-sm max-md:px-4 py-20">
        <h1 className="text-4xl font-heading md:text-5xl">404 Not Found</h1>
        <div className="h-px w-80 rounded  my-5 md:my-7" />
        <p className="md:text-xl font-heading text-gray-400 max-w-lg text-center">
          The page you are looking for does not exist or has been moved.
        </p>
        <a
          href="/console"
          className="group flex items-center gap-1 bg-white hover:bg-gray-200 px-7 py-2.5 text-gray-800 rounded-full mt-10 font-medium active:scale-95 transition-all"
        >
          Back to Console
          <svg
            className="group-hover:translate-x-0.5 transition"
            width={22}
            height={22}
            viewBox="0 0 22 22"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4.583 11h12.833m0 0L11 4.584M17.416 11 11 17.417"
              stroke="#1E1E1E"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
    </section>
  );
};

export default NotFoundPage;
