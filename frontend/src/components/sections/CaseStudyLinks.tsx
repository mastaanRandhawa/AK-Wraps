import stories from "@/content/project-stories.json";

export function CaseStudyLinks({ slug }: { slug: string }) {
  const matches = stories.filter(story => story.guides.includes(slug));
  if (!matches.length) return null;
  return <nav className="mt-10" aria-label="Case studies">
    <h2 className="text-2xl font-semibold">Inside our builds</h2>
    {matches.map(story => <a key={story.slug} className="block py-3 text-accent hover:underline"
      href={"/projects/" + story.slug + "/"}>{story.heading} ↗</a>)}
  </nav>;
}
