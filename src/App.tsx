import { useState } from 'react';

export default function App() {
  const [url, setUrl] = useState('');

  const handleDownload = async () => {
    // Send URL to backend
    const response = await fetch('http://localhost:5000/download', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url })
    });

    // Convert the response to a downloadable file (blob)
    const blob = await response.blob();
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'video.mp4'; // The name the user sees
    link.click();
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <input 
        type="text" 
        placeholder="Enter YouTube Link" 
        value={url} 
        onChange={(e) => setUrl(e.target.value)} 
      />
      <button onClick={handleDownload}>Download Now</button>
    </div>
  );
}