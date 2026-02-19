'use client';

import { useState } from 'react';
import styles from './page.module.css';

export default function Home() {
  const [formData, setFormData] = useState({
    recipient_type: '',
    purpose: '',
    tone: '',
    context: '',
    model: '',
    api_key: ''
  });
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    setCopied(false);

    try {
      const response = await fetch('http://localhost:3000/api/v1/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate email');
      }

      if (data.error) {
        throw new Error(data.error);
      }

      setResult(data);
    } catch (err) {
      setError(err.message || 'An error occurred');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCopy = () => {
    if (result && result.body) {
      navigator.clipboard.writeText(result.body);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>AI Email Generator</h1>

        {error && <div className={styles.error}><strong>Error:</strong> {error}</div>}

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.inputGroup}>
            <label className={styles.label} htmlFor="recipient_type">Recipient Type</label>
            <input
              className={styles.input}
              type="text"
              id="recipient_type"
              name="recipient_type"
              value={formData.recipient_type}
              onChange={handleChange}
              placeholder="e.g. Client, Manager, Colleague"
              required
            />
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label} htmlFor="purpose">Purpose</label>
            <input
              className={styles.input}
              type="text"
              id="purpose"
              name="purpose"
              value={formData.purpose}
              onChange={handleChange}
              placeholder="e.g. Follow up, Proposal, Apology"
              required
            />
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label} htmlFor="tone">Tone</label>
            <input
              className={styles.input}
              type="text"
              id="tone"
              name="tone"
              value={formData.tone}
              onChange={handleChange}
              placeholder="e.g. Friendly, Professional, Formal"
              required
            />
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label} htmlFor="context">Additional Context</label>
            <textarea
              className={styles.textarea}
              id="context"
              name="context"
              value={formData.context}
              onChange={handleChange}
              placeholder="Any specific details you want included..."
              required
            />
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label} htmlFor="model">Model (Optional)</label>
            <input
              className={styles.input}
              type="text"
              id="model"
              name="model"
              value={formData.model}
              onChange={handleChange}
              placeholder="e.g. gpt-4, gemini-pro (Defaults to system choice)"
            />
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label} htmlFor="api_key">API Key (Optional)</label>
            <input
              className={styles.input}
              type="password"
              id="api_key"
              name="api_key"
              value={formData.api_key}
              onChange={handleChange}
              placeholder="Override default API Key"
            />
          </div>

          <button type="submit" className={styles.button} disabled={loading}>
            {loading ? 'Generating...' : 'Generate Email'}
          </button>
        </form>

        {result && (
          <div className={styles.resultCard}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h2 className={styles.resultTitle} style={{ marginBottom: 0 }}>Generated Email</h2>
              {result.body && (
                <button
                  onClick={handleCopy}
                  type="button"
                  style={{
                    background: copied ? '#10b981' : 'rgba(255,255,255,0.1)',
                    border: 'none',
                    color: 'white',
                    padding: '0.5rem 1rem',
                    borderRadius: '0.5rem',
                    cursor: 'pointer',
                    fontSize: '0.875rem',
                    transition: 'all 0.2s',
                  }}
                >
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              )}
            </div>

            {result.subject && <div className={styles.subjectLine}><strong>Subject:</strong> {result.subject}</div>}

            <div className={styles.emailBody}>
              {result.body || (
                <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'monospace' }}>
                  {JSON.stringify(result, null, 2)}
                </pre>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
