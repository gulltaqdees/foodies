"use client";
export default function Error({ error }) {
  return (
    <main className="error">
      <h1>An error occurred</h1>
      <p>Failed to share meals data. Please try again later.</p>
      <p>{error.message}</p>
    </main>
  );
}
