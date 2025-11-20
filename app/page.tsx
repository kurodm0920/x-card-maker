// app/page.tsx
'use client';

import { useState } from 'react';

export default function Home() {
  const [targetUrl, setTargetUrl] = useState('');
  const [title, setTitle] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [generatedUrl, setGeneratedUrl] = useState('');

  const createLink = () => {
    const params = new URLSearchParams({
      url: targetUrl,
      title: title,
      img: imageUrl,
    });
    setGeneratedUrl(`${window.location.origin}/share?${params.toString()}`);
  };

  return (
    <div style={{ maxWidth: '600px', margin: '50px auto', padding: '20px', fontFamily: 'sans-serif' }}>
      <h1 style={{ fontSize: '24px', marginBottom: '20px', fontWeight: 'bold' }}>Xカード作成ツール</h1>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input 
          placeholder="飛び先のURL (例: https://youtube.com...)" 
          value={targetUrl} onChange={(e) => setTargetUrl(e.target.value)}
          style={{ padding: '10px', fontSize: '16px', border: '1px solid #ccc' }}
        />
        <input 
          placeholder="カードのタイトル" 
          value={title} onChange={(e) => setTitle(e.target.value)}
          style={{ padding: '10px', fontSize: '16px', border: '1px solid #ccc' }}
        />
        <input 
          placeholder="画像のURL" 
          value={imageUrl} onChange={(e) => setImageUrl(e.target.value)}
          style={{ padding: '10px', fontSize: '16px', border: '1px solid #ccc' }}
        />
        <button 
          onClick={createLink}
          style={{ padding: '12px', background: 'black', color: 'white', fontSize: '16px', cursor: 'pointer' }}
        >
          リンクを作成
        </button>
      </div>

      {generatedUrl && (
        <div style={{ marginTop: '30px', padding: '20px', background: '#f0f9ff' }}>
          <p style={{ fontWeight: 'bold', marginBottom: '10px' }}>↓ これをXに貼ってください！</p>
          <textarea 
            readOnly 
            value={generatedUrl} 
            style={{ width: '100%', height: '60px', padding: '10px' }}
          />
        </div>
      )}
    </div>
  );
}