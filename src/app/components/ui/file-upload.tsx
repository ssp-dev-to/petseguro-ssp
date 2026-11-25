import * as React from "react";
import { cn } from "../../lib/utils";
import { Upload, X, Image as ImageIcon, Video } from "lucide-react";

export interface FileUploadProps {
  accept?: string;
  multiple?: boolean;
  maxSize?: number;
  maxFiles?: number;
  onFilesSelected?: (files: File[]) => void;
  type?: "image" | "video" | "any";
  className?: string;
}

const FileUpload = React.forwardRef<HTMLDivElement, FileUploadProps>(
  (
    {
      accept,
      multiple = false,
      maxSize,
      maxFiles = 5,
      onFilesSelected,
      type = "any",
      className,
    },
    ref
  ) => {
    const [files, setFiles] = React.useState<File[]>([]);
    const [isDragging, setIsDragging] = React.useState(false);
    const inputRef = React.useRef<HTMLInputElement>(null);

    const acceptedTypes = {
      image: "image/*",
      video: "video/*",
      any: accept || "*/*",
    };

    const handleFiles = (newFiles: FileList | null) => {
      if (!newFiles) return;

      const fileArray = Array.from(newFiles);
      const validFiles = fileArray.filter((file) => {
        if (maxSize && file.size > maxSize) return false;
        return true;
      });

      const totalFiles = multiple
        ? [...files, ...validFiles].slice(0, maxFiles)
        : validFiles.slice(0, 1);

      setFiles(totalFiles);
      onFilesSelected?.(totalFiles);
    };

    const handleDrop = (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      handleFiles(e.dataTransfer.files);
    };

    const handleDragOver = (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(true);
    };

    const handleDragLeave = () => {
      setIsDragging(false);
    };

    const removeFile = (index: number) => {
      const newFiles = files.filter((_, i) => i !== index);
      setFiles(newFiles);
      onFilesSelected?.(newFiles);
    };

    const getIcon = () => {
      if (type === "image") return <ImageIcon className="h-8 w-8" />;
      if (type === "video") return <Video className="h-8 w-8" />;
      return <Upload className="h-8 w-8" />;
    };

    return (
      <div ref={ref} className={cn("w-full", className)}>
        <div
          onClick={() => inputRef.current?.click()}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={cn(
            "flex flex-col items-center justify-center gap-3 rounded-[var(--radius-lg)] border-2 border-dashed p-8 transition-all duration-200 cursor-pointer",
            isDragging
              ? "border-primary bg-accent"
              : "border-border bg-input-background hover:border-primary hover:bg-accent"
          )}
        >
          <div className="text-muted-foreground">{getIcon()}</div>
          <div className="text-center">
            <p className="text-base font-medium text-foreground">
              {type === "image" && "Adicionar fotos"}
              {type === "video" && "Adicionar vídeos"}
              {type === "any" && "Adicionar arquivos"}
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Arraste e solte ou clique para selecionar
            </p>
          </div>
          <input
            ref={inputRef}
            type="file"
            accept={acceptedTypes[type]}
            multiple={multiple}
            onChange={(e) => handleFiles(e.target.files)}
            className="hidden"
          />
        </div>

        {files.length > 0 && (
          <div className="mt-4 grid grid-cols-2 gap-3">
            {files.map((file, index) => (
              <div
                key={index}
                className="relative flex items-center gap-3 rounded-[var(--radius-lg)] border border-border bg-card p-3"
              >
                <div className="flex-shrink-0 text-muted-foreground">
                  {file.type.startsWith("image/") ? (
                    <ImageIcon className="h-5 w-5" />
                  ) : file.type.startsWith("video/") ? (
                    <Video className="h-5 w-5" />
                  ) : (
                    <Upload className="h-5 w-5" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{file.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {(file.size / 1024).toFixed(1)} KB
                  </p>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeFile(index);
                  }}
                  className="flex-shrink-0 rounded-full p-1 hover:bg-accent transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }
);

FileUpload.displayName = "FileUpload";

export { FileUpload };
