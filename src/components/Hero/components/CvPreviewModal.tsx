import React, { useState, useEffect } from "react";
import { Download, ExternalLink, FileText, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export const CV_DOC_ID = "17__vxBfHmCjv9nB3fkRtlDwqr44Lo93i";
export const CV_PREVIEW_URL = `https://docs.google.com/document/d/${CV_DOC_ID}/preview`;
export const CV_DOWNLOAD_URL = `https://docs.google.com/document/d/${CV_DOC_ID}/export?format=pdf`;

interface CvPreviewModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const CvPreviewModal: React.FC<CvPreviewModalProps> = ({
  open,
  onOpenChange,
}) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (open) {
      setIsLoading(true);
    }
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl w-[95vw] h-[88vh] p-0 gap-0 flex flex-col overflow-hidden border-border bg-background/95 backdrop-blur-xl">
        <DialogHeader className="px-6 py-4 pr-12 border-b border-border flex flex-row items-center justify-between space-y-0 gap-4">
          <div className="flex items-center gap-3 text-left">
            <div className="w-9 h-9 rounded-full bg-gradient-primary flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4 text-white" />
            </div>
            <div>
              <DialogTitle className="text-base sm:text-lg font-bold text-foreground">
                Yumna Ataba — CV
              </DialogTitle>
              <DialogDescription className="text-xs sm:text-sm text-muted-foreground">
                Live preview synced from Google Docs
              </DialogDescription>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={CV_PREVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold bg-[#FFF3F7] text-[#B85073] border border-[#F6CDD9] hover:bg-[#FFE6EE] hover:border-[#EAA5BC] transition-all dark:bg-pink-500/15 dark:text-pink-200 dark:border-pink-400/30"
              title="Open in new tab"
            >
              <ExternalLink className="w-4 h-4" />
              <span className="hidden sm:inline">Open</span>
            </a>
            <a
              href={CV_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-[#E68AA8] hover:bg-[#DC7A9A] text-white shadow-[0_8px_20px_-6px_rgba(230,138,168,0.5)] hover:-translate-y-0.5 transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </a>
          </div>
        </DialogHeader>

        <div className="relative flex-1 w-full bg-muted/20">
          {isLoading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-muted-foreground bg-background/60 z-10">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
              <p className="text-sm">Loading CV preview...</p>
            </div>
          )}
          <iframe
            src={CV_PREVIEW_URL}
            title="Yumna Ataba CV Preview"
            className="w-full h-full border-0"
            onLoad={() => setIsLoading(false)}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};
