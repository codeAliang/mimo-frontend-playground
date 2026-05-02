import React, { useState } from 'react';

const MOCK_RESPONSES = {
  button: `<button className="btn-primary">\n  Click Me\n</button>`,
  card: `<div className="card">\n  <img src="..." alt="thumbnail" />\n  <h3>Card Title</h3>\n  <p>Card description goes here.</p>\n</div>`,
  form: `<form onSubmit={handleSubmit}>\n  <label htmlFor="email">Email</label>\n  <input id="email" type="email" placeholder="Enter your email" />\n  <button type="submit">Submit</button>\n</form>`,
};

function App() {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);

  const handleGenerate = () => {
    if (!input.trim()) return;
    setLoading(true);
    setResponse('');

    // Simulate MiMo API streaming response
    const key = Object.keys(MOCK_RESPONSES).find((k) => input.toLowerCase().includes(k));
    const result = key ? MOCK_RESPONSES[key] : `// MiMo generated code for: "${input}"\n<div className="component">\n  <p>Generated content based on your description.</p>\n</div>`;

    let index = 0;
    const interval = setInterval(() => {
      index += 2;
      setResponse(result.slice(0, index));
      if (index >= result.length) {
        clearInterval(interval);
        setLoading(false);
        setHistory((prev) => [{ prompt: input, timestamp: new Date().toLocaleTimeString() }, ...prev]);
      }
    }, 30);
  };

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '2rem', fontFamily: 'system-ui, sans-serif' }}>
      <header style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>MiMo Frontend Playground</h1>
        <p style={{ color: '#666' }}>Explore Xiaomi MiMo API for UI component generation</p>
      </header>

      <section style={{ marginBottom: '2rem' }}>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Describe the UI component you want (e.g., 'a login button', 'a product card', 'a contact form')..."
          style={{
            width: '100%',
            height: 100,
            padding: '1rem',
            borderRadius: 8,
            border: '1px solid #ddd',
            fontSize: 14,
            resize: 'vertical',
            boxSizing: 'border-box',
          }}
        />
        <button
          onClick={handleGenerate}
          disabled={loading || !input.trim()}
          style={{
            marginTop: '0.75rem',
            padding: '0.75rem 2rem',
            borderRadius: 8,
            border: 'none',
            background: loading ? '#ccc' : '#ff6900',
            color: '#fff',
            fontSize: 16,
            cursor: loading ? 'not-allowed' : 'pointer',
            fontWeight: 600,
          }}
        >
          {loading ? 'Generating...' : 'Generate with MiMo'}
        </button>
      </section>

      <section style={{ background: '#1e1e1e', borderRadius: 8, padding: '1.5rem', minHeight: 150 }}>
        <h3 style={{ color: '#fff', marginTop: 0, fontSize: 14, opacity: 0.7 }}>Output</h3>
        <pre style={{ color: '#4ec9b0', fontSize: 14, whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>
          {response || '// Waiting for input...'}
        </pre>
      </section>

      {history.length > 0 && (
        <section style={{ marginTop: '2rem' }}>
          <h3 style={{ fontSize: 16, marginBottom: '0.75rem' }}>History</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {history.map((item, i) => (
              <li key={i} style={{ padding: '0.5rem 0', borderBottom: '1px solid #eee', color: '#555', fontSize: 14 }}>
                [{item.timestamp}] {item.prompt}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

export default App;
