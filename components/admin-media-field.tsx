"use client";

import { useEffect, useState } from "react";

export function AdminMediaField({
  id,
  name,
  label,
  accept,
  kind,
  currentUrl,
  required = false,
  helper,
}: {
  id: string;
  name: string;
  label: string;
  accept: string;
  kind: "image" | "video";
  currentUrl?: string | null;
  required?: boolean;
  helper?: string;
}) {
  const [previewUrl, setPreviewUrl] = useState(currentUrl ?? "");
  const [temporaryUrl, setTemporaryUrl] = useState("");

  useEffect(() => () => {
    if (temporaryUrl) URL.revokeObjectURL(temporaryUrl);
  }, [temporaryUrl]);

  return (
    <div className="field admin-media-field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        name={name}
        type="file"
        accept={accept}
        required={required}
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (!file) {
            setPreviewUrl(currentUrl ?? "");
            return;
          }
          const nextUrl = URL.createObjectURL(file);
          setTemporaryUrl(nextUrl);
          setPreviewUrl(nextUrl);
        }}
      />
      {helper ? <small>{helper}</small> : null}
      {previewUrl && kind === "image" ? <img className="admin-media-preview" src={previewUrl} alt="Selected media preview" /> : null}
      {previewUrl && kind === "video" ? <video className="admin-media-preview" src={previewUrl} controls preload="metadata" /> : null}
    </div>
  );
}
