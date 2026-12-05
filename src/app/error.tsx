'use client';

export default function GlobalError({ error }: { error: { message: string } }) {
  return (
    <div>
      <h2>Er is iets misgegaan</h2>
      <code>Foutmelding: {error.message}</code>
    </div>
  );
}
