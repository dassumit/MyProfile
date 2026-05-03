// components/Projects.tsx
export default function Projects() {
    return (
      <section className="p-10">
        <h2 className="text-3xl mb-4">Projects</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="border p-4 rounded-xl">
            Playwright Framework
          </div>
          <div className="border p-4 rounded-xl">
            Karate API Framework
          </div>
        </div>
      </section>
    );
  }