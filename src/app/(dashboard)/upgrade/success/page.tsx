"use client";
import React, { useEffect } from "react";

const page = () => {
  // go to dashboard after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      window.location.href = "/";
    }, 3000);

    return () => clearTimeout(timer);
  }, []);
  return (
    <main className=" py-3 px-6 min-h-screen flex items-center justify-center">
      {/*successfull purchase subscription*/}
      <section className=" max-w-250 mx-auto px-2 lg:p-0">
        <section className=" w-full text-center mb-10">
          <h1 className=" text-4xl font-bold text-white font-heading">
            Subscription Purchased Successfully
          </h1>
          <h3 className=" text-lg mt-5 font-medium text-gray-400 font-mono">
            Thank you for your purchase! Your subscription has been activated
            successfully. You can now enjoy the benefits of your chosen plan.
          </h3>

          <h3 className=" text-lg mt-5 font-medium text-gray-400 font-mono">
            You will be redirected to the dashboard in a few seconds...
          </h3>
        </section>
      </section>
    </main>
  );
};

export default page;
