import React from "react";
import { useRouteError } from "react-router-dom";

function ErrorPage() {
  const error = useRouteError();

  return (
    <div className="flex justify-center min-h-screen items-center flex-col bg-special-mainBg">
      <h1 className="text-3xl font-bold text-primary">Oops!</h1>
      <p className="my-4 text-gray-01">Sorry, an unexpected error has occurred.</p>
      <p className="text-gray-02">{error?.statusText || error?.message}</p>
    </div>
  );
}

export default ErrorPage;
