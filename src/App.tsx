import './App.css'
import { useState } from 'react'

function App() {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUrl(e.target.value);
  };

  const handleDownload = async () => {
    if (!url) return;
    setResult('Downloading...');
    try {
      const res = await fetch(`/api?url=${encodeURIComponent(url)}`);
      const data = await res.json();
      if (data.status === 'success') {
        setResult('Download successful!');
      } else {
        setResult('Error: ' + data.output);
      }
    } catch (err) {
      setResult('Error: ' + err);
    }
  };

  return (
    <>
      <input type="text" placeholder="Paste your link here" value={url} onChange={handleInputChange} />
      <button onClick={handleDownload}>Download</button>
      <div>{result}</div>
    </>
  );
}

export default App
