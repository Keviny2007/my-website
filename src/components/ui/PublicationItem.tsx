import type { Publication } from "@/data/publications";

interface PublicationItemProps {
  publication: Publication;
}

export default function PublicationItem({ publication }: PublicationItemProps) {
  const authorList = publication.authors.map((author, index) => {
    const isMe = author.toLowerCase().includes("kevin yang");
    return (
      <span key={index}>
        {index > 0 && ", "}
        {isMe ? <span className="me">{author}</span> : author}
      </span>
    );
  });

  return (
    <div className="pub-item">
      {publication.thumbnail && (
        <div className="pub-thumbnail">
          <img
            src={publication.thumbnail}
            alt={`${publication.title} thumbnail`}
            className="pub-thumbnail-img"
          />
        </div>
      )}
      <div className="pub-body">
        <p className="pub-title">{publication.title}</p>
        <p className="pub-authors">{authorList}</p>
        {publication.venue && (
          <span className="pub-venue">
            {publication.venue} {publication.year}
            {publication.oral && <span className="pub-oral"> · Oral</span>}
          </span>
        )}
        {publication.links && (publication.links.paper || publication.links.code || publication.links.project) && (
          <div className="pub-links">
            {publication.links.paper && (
              <a href={publication.links.paper} target="_blank" rel="noopener noreferrer">[paper]</a>
            )}
            {publication.links.code && (
              <a href={publication.links.code} target="_blank" rel="noopener noreferrer">[code]</a>
            )}
            {publication.links.project && (
              <a href={publication.links.project} target="_blank" rel="noopener noreferrer">[project]</a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
