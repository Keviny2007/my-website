import Section from "@/components/layout/Section";
import { news } from "@/data/news";

export default function News() {
  if (news.length === 0) return null;

  return (
    <Section id="news" title="News">
      <ul className="news-list">
        {news.map((item, index) => (
          <li key={index} className="news-row">
            <span className="news-date">{item.date}</span>
            <span className="news-body">
              {item.link ? (
                <a href={item.link} target="_blank" rel="noopener noreferrer">{item.content}</a>
              ) : (
                item.content
              )}
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
