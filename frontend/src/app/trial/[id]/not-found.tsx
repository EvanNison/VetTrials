export default function TrialNotFound() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <a href="/" className="text-secondary hover:underline text-sm mb-6 inline-block">
        &larr; Back to results
      </a>
      <div className="bg-danger/5 border border-danger/20 rounded-lg p-6 text-center">
        <h1 className="text-danger font-medium">Trial not found</h1>
      </div>
    </div>
  );
}
