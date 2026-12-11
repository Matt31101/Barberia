import { useRef, useState } from "react";
import { ALLOWED_IMAGE_TYPES, uploadImage } from "../../lib/adminApi";
import "./ImageField.css";

export default function ImageField({
  id,
  label = "Imagen",
  value,
  onChange,
  folder,
  baseName = "",
  error,
  hint = "JPG, PNG, WebP o AVIF. Hasta 5 MB.",
}) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState(null);

  async function handleFile(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setUploadError(null);

    const result = await uploadImage({ file, folder, baseName });
    setUploading(false);

    if (event.target) event.target.value = "";

    if (result.error) {
      setUploadError(result.error);
      return;
    }

    onChange(result.url);
  }

  return (
    <div className="image-field">
      <span className="field__label" id={`${id}-label`}>
        {label}
      </span>

      <div className="image-field__row">
        <div className="image-field__preview">
          {value ? (
            <img src={value} alt="Vista previa de la imagen elegida" loading="lazy" />
          ) : (
            <span className="image-field__empty">Sin imagen</span>
          )}
        </div>

        <div className="image-field__controls">
          <input
            ref={inputRef}
            className="sr-only"
            id={id}
            type="file"
            accept={ALLOWED_IMAGE_TYPES.join(",")}
            onChange={handleFile}
            aria-describedby={`${id}-hint`}
          />
          <label
            className="btn btn--ghost btn--small"
            htmlFor={id}
            aria-disabled={uploading}
          >
            {uploading ? "Subiendo…" : value ? "Reemplazar" : "Subir imagen"}
          </label>

          {value ? (
            <button
              type="button"
              className="text-link image-field__remove"
              onClick={() => {
                setUploadError(null);
                onChange("");
              }}
            >
              Quitar
            </button>
          ) : null}

          <span className="image-field__hint" id={`${id}-hint`}>
            {hint}
          </span>
        </div>
      </div>

      <div className="image-field__url field">
        <label className="field__label" htmlFor={`${id}-url`}>
          O pegá una URL
        </label>
        <input
          className="field__input"
          id={`${id}-url`}
          type="text"
          value={value ?? ""}
          onChange={(event) => onChange(event.target.value)}
          placeholder="/images/barber-1.jpg o https://…"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
        />
      </div>

      {uploading ? (
        <p className="image-field__status" role="status">
          Subiendo la imagen al almacenamiento…
        </p>
      ) : null}

      {uploadError ? (
        <p className="field__error" role="alert">
          {uploadError}
        </p>
      ) : null}

      {error ? (
        <p className="field__error" id={`${id}-error`} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
