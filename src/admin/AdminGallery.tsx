import { useRef, useState } from 'react';
import { Upload, Trash2, Image } from 'lucide-react';
import { useGallery } from '../hooks/useGallery';

export default function AdminGallery() {
  const { images, uploads, addFiles, removeUpload } = useGallery();
  const [notification, setNotification] = useState('');
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const uploadedIds = new Set(uploads.map((u) => u.id));

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(''), 3500);
  };

  const handleFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setBusy(true);
    const result = await addFiles(Array.from(fileList));
    setBusy(false);
    if (inputRef.current) inputRef.current.value = '';
    if (result.storageFull) {
      showNotification('⚠️ Browser storage is full. Remove some uploads and try again.');
    } else if (result.failed > 0) {
      showNotification(`Added ${result.added} photo(s). ${result.failed} file(s) could not be read.`);
    } else {
      showNotification(`Added ${result.added} photo(s) to the gallery.`);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: 900, fontSize: '1.75rem', marginBottom: '0.35rem' }}>
            Gallery Management
          </h1>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--gray-500)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Upload and manage community photos
          </p>
        </div>
        <button onClick={() => inputRef.current?.click()} disabled={busy} className="btn btn-primary btn-sm">
          <Upload size={14} /> {busy ? 'Adding…' : 'Upload Photos'}
        </button>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={(e) => handleFiles(e.target.files)}
      />

      {/* Upload zone */}
      <div
        role="button"
        tabIndex={0}
        style={{
          border: '3px dashed var(--gray-300)',
          padding: '3rem 2rem',
          textAlign: 'center',
          marginBottom: '2rem',
          background: 'var(--white)',
          cursor: 'pointer',
        }}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && inputRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          handleFiles(e.dataTransfer.files);
        }}
      >
        <Upload size={40} style={{ color: 'var(--gray-300)', marginBottom: '1rem' }} />
        <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1rem', marginBottom: '0.5rem' }}>
          Drop images here or click to upload
        </p>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--gray-500)' }}>
          JPG, PNG, WebP · resized automatically · saved in this browser
        </p>
      </div>

      {/* Gallery grid */}
      {images.length === 0 ? (
        <div className="empty-state">
          <Image size={32} style={{ marginBottom: '1rem', color: 'var(--gray-500)' }} />
          <h3 style={{ marginBottom: '0.5rem', fontSize: '1.1rem' }}>No images uploaded</h3>
          <p style={{ fontSize: '0.88rem', color: 'var(--gray-500)' }}>Upload images using the area above.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
          {images.map((img) => (
            <div
              key={img.id}
              style={{ border: '2px solid var(--ink)', boxShadow: '3px 3px 0 var(--ink)', overflow: 'hidden', position: 'relative' }}
            >
              <img src={img.src} alt={img.alt} style={{ width: '100%', height: '160px', objectFit: 'cover', display: 'block' }} />
              <div style={{ padding: '0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '2px solid var(--ink)' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--gray-500)' }}>
                  {uploadedIds.has(img.id) ? 'Uploaded' : 'In repo'}
                </span>
                {uploadedIds.has(img.id) && (
                  <button
                    onClick={() => removeUpload(img.id)}
                    aria-label={`Remove ${img.alt}`}
                    style={{
                      background: 'var(--coral)', border: '1px solid var(--ink)', padding: '0.2rem',
                      cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}
                  >
                    <Trash2 size={12} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {notification && <div className="neo-toast">{notification}</div>}
    </div>
  );
}
