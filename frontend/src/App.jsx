import { useState } from 'react';
import axios from 'axios';
import DesignSystemRenderer from './DesignSystemRenderer.jsx';

const API_BASE = (import.meta.env.VITE_API_URL || 'http://localhost:8100').replace(/\/$/, '');

const EXAMPLES = [
  'a settings screen with account, notifications, and privacy',
  'a music app home screen with a Spotify-inspired dark theme',
  'a checkout screen with a shipping address form and a place order button',
  'a contacts list screen, Notion style',
];

export default function App() {
  const [description, setDescription] = useState('');
  const [spec, setSpec] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showJson, setShowJson] = useState(false);

  const generate = async (text) => {
    const desc = (text ?? description).trim();
    if (!desc) return;
    setLoading(true);
    setError(null);
    try {
      const res = await axios.post(`${API_BASE}/generate`, { description: desc });
      setSpec(res.data);
    } catch (err) {
      const detail = err?.response?.data?.detail;
      if (detail?.error === 'schema_validation_failed') {
        setError({
          kind: 'validation',
          message: 'The model produced output that failed schema validation — this is the guardrail working as intended.',
          errors: detail.errors,
        });
      } else {
        setError({ kind: 'other', message: detail || err.message });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <h1 style={styles.title}>AI Design Kit</h1>
        <p style={styles.subtitle}>
          A small, closed component vocabulary + design tokens, expressed as JSON Schema —
          machine-readable enough that an LLM can generate a real screen from it, and every
          generation is validated against the contract before it renders.
        </p>
      </header>

      <div style={styles.inputRow}>
        <input
          value={description}
          onChange={e => setDescription(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && generate()}
          placeholder="Describe a screen…"
          style={styles.input}
        />
        <button onClick={() => generate()} disabled={loading} style={styles.generateBtn}>
          {loading ? 'Generating…' : 'Generate'}
        </button>
      </div>

      <div style={styles.examples}>
        {EXAMPLES.map((ex, i) => (
          <button key={i} onClick={() => { setDescription(ex); generate(ex); }} style={styles.exampleChip}>
            {ex}
          </button>
        ))}
      </div>

      {error && (
        <div style={{ ...styles.errorBox, ...(error.kind === 'validation' ? styles.errorBoxValidation : {}) }}>
          <strong>{error.kind === 'validation' ? 'Schema validation caught this one' : 'Error'}</strong>
          <div style={{ marginTop: 4 }}>{error.message}</div>
          {error.errors && (
            <ul style={{ marginTop: 8, paddingLeft: 18, fontSize: 13 }}>
              {error.errors.map((e, i) => (
                <li key={i}><code>{e.path.join('.')}</code>: {e.message}</li>
              ))}
            </ul>
          )}
        </div>
      )}

      <div style={styles.stage}>
        <DesignSystemRenderer spec={spec} />

        {spec && (
          <div style={styles.jsonPanel}>
            <button onClick={() => setShowJson(v => !v)} style={styles.jsonToggle}>
              {showJson ? 'Hide' : 'Show'} generated spec (JSON)
            </button>
            {showJson && <pre style={styles.jsonBlock}>{JSON.stringify(spec, null, 2)}</pre>}
          </div>
        )}
      </div>

      <footer style={styles.footer}>
        <span style={styles.footerText}>design-system/tokens.json &amp; components.schema.json</span>
      </footer>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh', background: '#F5F5F7', padding: '48px 24px',
    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24,
    fontFamily: '-apple-system, "SF Pro Display", system-ui, sans-serif',
  },
  header: { maxWidth: 640, textAlign: 'center' },
  title: { fontSize: 32, fontWeight: 700, margin: 0, letterSpacing: '-0.02em' },
  subtitle: { fontSize: 15, color: '#6E6E73', lineHeight: 1.5, marginTop: 8 },
  inputRow: { display: 'flex', gap: 10, width: '100%', maxWidth: 560 },
  input: {
    flex: 1, padding: '12px 16px', fontSize: 15, border: '1.5px solid #D1D1D6',
    borderRadius: 10, outline: 'none', background: '#fff',
  },
  generateBtn: {
    padding: '12px 22px', fontSize: 15, fontWeight: 600, border: 'none',
    borderRadius: 10, background: '#007AFF', color: '#fff', cursor: 'pointer',
  },
  examples: { display: 'flex', flexWrap: 'wrap', gap: 8, maxWidth: 560, justifyContent: 'center' },
  exampleChip: {
    padding: '6px 12px', fontSize: 12.5, border: '1px solid #D1D1D6', borderRadius: 100,
    background: '#fff', color: '#3C3C43', cursor: 'pointer',
  },
  errorBox: {
    maxWidth: 560, padding: '14px 16px', borderRadius: 10, background: '#FFF3F2',
    border: '1px solid #FFCDC9', color: '#B3261E', fontSize: 14,
  },
  errorBoxValidation: { background: '#FFF9E6', border: '1px solid #FFE58F', color: '#8A6D00' },
  stage: { display: 'flex', gap: 24, alignItems: 'flex-start', flexWrap: 'wrap', justifyContent: 'center' },
  jsonPanel: { maxWidth: 420 },
  jsonToggle: {
    padding: '8px 14px', fontSize: 13, border: '1px solid #D1D1D6', borderRadius: 100,
    background: '#fff', cursor: 'pointer',
  },
  jsonBlock: {
    marginTop: 10, padding: 14, background: '#1C1C1E', color: '#E5E5EA', borderRadius: 10,
    fontSize: 12, lineHeight: 1.5, maxHeight: 600, overflow: 'auto', width: 380, boxSizing: 'border-box',
  },
  footer: { marginTop: 12 },
  footerText: { color: '#8E8E93', fontSize: 13 },
};
