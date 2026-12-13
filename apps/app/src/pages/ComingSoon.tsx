export function ComingSoon({ title }: { title: string }) {
  return (
    <div className="bg-white lg:mx-6 lg:mt-2 lg:rounded-2xl">
      <h1 className="bg-grey-light py-3 text-center text-lg lg:bg-white">{title}</h1>
      <div className="px-a py-a3 text-center">
        <p className="text-xl font-medium">Coming soon</p>
        <p className="mt-2 text-ink-soft">We're building this part of Self next.</p>
      </div>
    </div>
  );
}
