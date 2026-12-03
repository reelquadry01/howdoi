import Link from "next/link";
export default function NotFound() {
  return (<div className="reading">
    <div className="pattern-diamonds" aria-hidden="true" />
    <h1 className="mt-4 font-serif text-3xl font-bold">We no see that page</h1>
    <p className="mt-3">Sorry — the page you are looking for is not here. It may have moved, or the address may have a mistake in it. No wahala: nothing is lost.</p>
    <ul className="mt-5 space-y-2">
      <li><Link className="touch inline-flex items-center font-semibold text-pine underline" href="/">Go to the home page and search again</Link></li>
      <li><Link className="touch inline-flex items-center font-semibold text-pine underline" href="/topics">Browse topics — bank, NIN, CAC, electricity and more</Link></li>
      <li><Link className="touch inline-flex items-center font-semibold text-pine underline" href="/official-links">Open the official links directory</Link></li>
    </ul></div>);
}
