import { motion } from "framer-motion";
import { FileText, Mail, Github, Linkedin } from "lucide-react";
import { profile } from "@/data/profile";
import profilePic from "@/assets/icons/pfp.jpg";

function EmailButton({ email }: { email: string }) {
  const [user, domain] = email.split("@");
  const [host, ...tldParts] = domain.split(".");
  const tld = tldParts.join(".");
  return (
    <a href={`mailto:${email}`} className="icon-btn">
      <Mail size={15} className="icon-btn-icon" />
      <span>
        <span className="icon-btn-main">{user}</span>
        {" "}<span className="icon-btn-muted">at</span>{" "}
        <span className="icon-btn-main">{host}</span>
        {" "}<span className="icon-btn-muted">dot</span>{" "}
        <span className="icon-btn-main">{tld}</span>
      </span>
    </a>
  );
}

export default function Hero() {
  return (
    <header id="top" className="container">
      <motion.div
        className="hero"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <img src={profilePic} alt={profile.name} className="hero-avatar" />
        <h1 className="hero-name">{profile.name}</h1>
        <p className="hero-role">{profile.department}</p>
        <p className="hero-affil">{profile.affiliation}</p>

        <div className="hero-links">
          <a href="/Kevin_Resume.pdf" target="_blank" rel="noopener noreferrer" className="icon-btn">
            <FileText size={15} className="icon-btn-icon" />
            <span className="icon-btn-main">CV</span>
          </a>
          <a href="https://scholar.google.com/citations?user=PNJSQjQAAAAJ&hl=en" target="_blank" rel="noopener noreferrer" className="icon-btn">
            <svg width="15" height="15" viewBox="0 0 24 24" className="icon-btn-icon" fill="currentColor">
              <path d="M12 24a7 7 0 1 1 0-14 7 7 0 0 1 0 14zm0-24L0 9.5l4.838 3.94A8 8 0 0 1 12 10a8 8 0 0 1 7.162 3.44L24 9.5z"/>
            </svg>
            <span className="icon-btn-main">Scholar</span>
          </a>
          {profile.links.github && (
            <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="icon-btn">
              <Github size={15} className="icon-btn-icon" />
              <span className="icon-btn-main">GitHub</span>
            </a>
          )}
          {profile.links.linkedin && (
            <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="icon-btn">
              <Linkedin size={15} className="icon-btn-icon" />
              <span className="icon-btn-main">LinkedIn</span>
            </a>
          )}
          <EmailButton email={profile.email} />
        </div>
      </motion.div>
    </header>
  );
}
