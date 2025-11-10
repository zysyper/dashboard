import React, { useState } from "react";

export default function CSVUploadButton({
  apiUrl = "http://localhost:8080/api/bea-cukai/upload",
  fieldName = "file",
  maxSizeMB = 100,
}) {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState(null);
  const [progress, setProgress] = useState(0);

  // Handle file input
  function onChange(e) {
    setMessage(null);
    const f = e.target.files?.[0];
    if (!f) return setFile(null);

    if (
      !f.name.toLowerCase().endsWith(".csv") &&
      !f.name.toLowerCase().endsWith(".xlsx")
    ) {
      setMessage({
        type: "error",
        text: "File harus berekstensi .csv dan .xlsx",
      });
      return setFile(null);
    }

    if (f.size > maxSizeMB * 1024 * 1024) {
      setMessage({
        type: "error",
        text: `Ukuran file maksimal ${maxSizeMB} MB`,
      });
      return setFile(null);
    }

    setFile(f);
  }

  // Upload via fetch (tanpa progress)
  async function upload() {
    if (!file) return;
    setUploading(true);
    setProgress(0);
    setMessage(null);

    try {
      const formData = new FormData();
      formData.append(fieldName, file);

      const res = await fetch(apiUrl, {
        method: "POST",
        body: formData,
      });

      const text = await res.text();
      let data = null;
      try {
        data = JSON.parse(text);
      } catch {
        data = { message: text };
      }

      if (!res.ok) {
        throw new Error(data.message || `Server error: ${res.status}`);
      }

      setMessage({
        type: "success",
        text: data.message || "Upload berhasil ke server Spring Boot!",
      });
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    } finally {
      setUploading(false);
      setProgress(100);
      setTimeout(() => setProgress(0), 800);
    }
  }

  // Upload with progress
  function uploadWithProgress() {
    if (!file) return;
    setUploading(true);
    setProgress(0);
    setMessage(null);

    const xhr = new XMLHttpRequest();
    xhr.open("POST", apiUrl);

    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) {
        setProgress(Math.round((e.loaded / e.total) * 100));
      }
    };

    xhr.onload = () => {
      setUploading(false);
      let resp;
      try {
        resp = JSON.parse(xhr.responseText);
      } catch {
        resp = { message: xhr.responseText };
      }

      if (xhr.status >= 200 && xhr.status < 300) {
        setMessage({
          type: "success",
          text: resp.message || "Upload berhasil ke Spring Boot!",
        });
      } else {
        setMessage({
          type: "error",
          text: resp.message || `Server error ${xhr.status}`,
        });
      }

      setTimeout(() => setProgress(0), 800);
    };

    xhr.onerror = () => {
      setUploading(false);
      setMessage({
        type: "error",
        text: "Kesalahan jaringan saat upload",
      });
      setTimeout(() => setProgress(0), 800);
    };

    const form = new FormData();
    form.append(fieldName, file);
    xhr.send(form);
  }

  return (
    <div className="csv-upload-component" style={{ maxWidth: 480 }}>
      <label style={{ display: "block", marginBottom: 8 }}>
        Pilih file CSV
        <input
          type="file"
          accept=".csv,text/csv,xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          onChange={onChange}
          disabled={uploading}
          style={{ display: "block", marginTop: 6 }}
        />
      </label>

      {file && (
        <div style={{ marginBottom: 8 }}>
          <strong>Dipilih:</strong> {file.name} —{" "}
          {(file.size / 1024 / 1024).toFixed(2)} MB
        </div>
      )}

      <div style={{ display: "flex", gap: 8 }}>
        <button
          onClick={upload}
          disabled={!file || uploading}
          style={{ padding: "8px 12px" }}
        >
          {uploading ? "Mengirim..." : "Kirim (fetch)"}
        </button>

        <button
          onClick={uploadWithProgress}
          disabled={!file || uploading}
          style={{ padding: "8px 12px" }}
        >
          {uploading ? `Uploading (${progress}%)` : "Kirim (progress)"}
        </button>

        <button
          onClick={() => {
            setFile(null);
            setMessage(null);
          }}
          disabled={uploading}
          style={{ padding: "8px 12px" }}
        >
          Clear
        </button>
      </div>

      {progress > 0 && (
        <div style={{ marginTop: 8 }}>
          <div
            style={{
              height: 8,
              background: "#eee",
              borderRadius: 4,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${progress}%`,
                height: "100%",
                background: "#4caf50",
              }}
            />
          </div>
        </div>
      )}

      {message && (
        <div
          style={{
            marginTop: 8,
            color: message.type === "error" ? "#b00020" : "#006400",
          }}
        >
          {message.text}
        </div>
      )}
    </div>
  );
}
