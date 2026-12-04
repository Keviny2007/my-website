import Section from "@/components/layout/Section";
import PublicationItem from "@/components/ui/PublicationItem";
import { publications, publicationTopics } from "@/data/publications";

export default function Publications() {
  if (publications.length === 0) return null;

  return (
    <Section id="publications" title="Selected Publications">
      {publicationTopics.map((topic) => (
        <div key={topic} className="pub-group">
          <h3 className="pub-topic">{topic}</h3>
          {publications
            .filter((pub) => pub.topic === topic)
            .map((pub) => (
              <PublicationItem key={pub.title} publication={pub} />
            ))}
        </div>
      ))}
    </Section>
  );
}
