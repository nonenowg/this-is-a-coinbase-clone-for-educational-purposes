import Button from "../components/common/Button";
import Card from "../components/common/Card";
import { learnArticles } from "../data/mockData";

function Learn() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Learn crypto basics</h1>
      <p className="mt-3 max-w-3xl text-slate-600">
        Explore beginner-friendly lessons inspired by Coinbase Learn. Images are placeholders so you can replace them with your preferred assets later.
      </p>

      <div className="mt-9 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {learnArticles.map((article) => (
          <Card key={article.id} className="flex flex-col">
            <div className="mb-4 flex h-40 items-center justify-center rounded-xl border border-dashed border-[#cbd5e1] bg-[#f8faff] text-sm font-medium text-slate-500">
              Image Placeholder
            </div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0052ff]">{article.level}</p>
            <h2 className="mt-2 text-xl font-semibold text-slate-900">{article.title}</h2>
            <p className="mt-3 text-sm text-slate-600">{article.summary}</p>
            <Button variant="ghost" className="mt-5 self-start px-0">
              Read article →
            </Button>
          </Card>
        ))}
      </div>
    </section>
  );
}

export default Learn;
