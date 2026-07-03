import { Building2, FlaskConical } from "lucide-react";
import Section from "@/components/layout/Section";
import { profile } from "@/data/profile";
import { experiences } from "@/data/experience";

export default function About() {
  return (
    <Section id="about" title="About">
      <p>{profile.bio}</p>

      <h3 className="exp-inline-heading">Recent Experience</h3>
      <ul className="exp-inline-list">
        {experiences.map((exp, index) => (
          <li key={index} className="exp-inline-item">
            {exp.type === "research" ? (
              <FlaskConical size={14} className="exp-inline-icon" />
            ) : (
              <Building2 size={14} className="exp-inline-icon" />
            )}
            <span>
              {exp.title}, <strong>{exp.organization}</strong>, {exp.period}
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
