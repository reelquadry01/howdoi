"use client";
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (<div className="reading">
    <h1 className="font-serif text-3xl font-bold">Something went wrong on our side</h1>
    <p className="mt-3">We are sorry about that — it is not your fault, and nothing you typed has been sent anywhere. If your network is slow, give it a moment and try again.</p>
    <p className="mt-5"><button type="button" onClick={reset} className="touch rounded-md bg-pine px-5 font-semibold text-white hover:bg-pine-dark">Try again</button></p>
    <p className="mt-3">If it keeps happening, the <a className="underline font-semibold" href="/official-links">official links directory</a> can take you straight to the organisation you need.</p>
  </div>);
}
