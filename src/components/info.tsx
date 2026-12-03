export function InfoPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (<div className="reading"><h1 className="font-serif text-3xl font-bold">{title}</h1><div className="mt-4 space-y-4">{children}</div></div>);
}
