import React from "react";
import { ExternalLink, Award } from "lucide-react";
import { Certificate } from "./types";

const CertificatesAndAwards: React.FC<{ certificates: Certificate[] }> = ({
  certificates,
}) => (
  <div className="glass-card p-8 rounded-3xl h-fit animate-scale-in">
    <h3 className="text-2xl font-bold mb-6 flex items-center gap-3 text-foreground">
      <Award className="w-6 h-6 text-primary" />
      Certificates & Awards
    </h3>

    <div className="space-y-4">
      {certificates.map((cert, idx) => (
        <a
          key={idx}
          href={cert.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex justify-between items-center gap-4 p-4 rounded-2xl border border-border hover:border-primary/50 bg-background/40 transition-all group hover-lift"
        >
          <div>
            <p className="text-base sm:text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
              {cert.name}
            </p>
            <p className="text-sm text-muted-foreground mt-0.5">{cert.issuer}</p>
          </div>

          <div className="flex flex-col items-end shrink-0 gap-1">
            <span className="text-lg font-bold text-primary">{cert.year}</span>
            <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
          </div>
        </a>
      ))}
    </div>
  </div>
);

export default CertificatesAndAwards;
