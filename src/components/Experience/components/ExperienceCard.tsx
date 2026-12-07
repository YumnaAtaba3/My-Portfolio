import React from "react";
import { Briefcase, Calendar, MapPin, ExternalLink } from "lucide-react";
import { ExperienceItem } from "./types";

const ExperienceCard: React.FC<{ experience: ExperienceItem }> = ({
  experience,
}) => (
  <div className="glass-card p-6 sm:p-8 rounded-3xl hover-lift animate-slide-up">
    {/* Header */}
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-2xl bg-gradient-primary flex items-center justify-center shrink-0 shadow-md">
          <Briefcase className="w-7 h-7 text-white" />
        </div>
        <div>
          <h3 className="text-xl sm:text-2xl font-bold text-foreground">
            {experience.title}
          </h3>
          <p className="text-base sm:text-lg text-primary font-semibold">
            {experience.company}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap lg:flex-col lg:items-end gap-x-4 gap-y-1 text-sm text-muted-foreground shrink-0">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-primary/70" />
          <span>{experience.period}</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-primary/70" />
          <span>{experience.location}</span>
        </div>
      </div>
    </div>

    <p className="text-muted-foreground leading-relaxed mb-6">
      {experience.description}
    </p>

    {/* Achievements */}
    {experience.achievements.length > 0 && (
      <div className="space-y-3 pt-4 border-t border-border/60">
        <h4 className="text-base font-semibold text-foreground">
          Key Achievements
        </h4>
        <ul className="space-y-2.5">
          {experience.achievements.map((achievement, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 text-sm sm:text-base text-muted-foreground"
            >
              <span className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
              <span>{achievement}</span>
            </li>
          ))}
        </ul>
      </div>
    )}

    {/* Links */}
    {experience.links && (
      <div className="mt-6 flex flex-wrap gap-3">
        {experience.links.map((link, idx) => (
          <a
            key={idx}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary border border-primary/20 rounded-full hover:bg-primary hover:text-white transition-colors text-sm font-medium"
          >
            <ExternalLink className="w-4 h-4" />
            {link.label}
          </a>
        ))}
      </div>
    )}
  </div>
);

export default ExperienceCard;
