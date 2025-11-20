// app/page.tsx (ファイルアップロード対応版)
'use client';

import { useState } from 'react';

export default function Home() {
  const [targetUrl, setTargetUrl] = useState('');
  const [title, setTitle] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [generatedUrl, setGeneratedUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      // iPhoneの写真フォルダからファイルが選ばれた！
      setImageFile(e.target.files[0]); 
    } else {
      setImageFile(null);
    }
  };

  const createLink = async () => {
    setError('');
    setLoading(true);

    if (!imageFile) {
      setError('画像ファイルを選択してください。');
      setLoading(false);
      return;
    }
    
    // FormDataを使って画像と文字情報をまとめてAPIに送る
    const formData = new FormData();
    formData.append('image', imageFile);
    formData.append('title', title);
    formData.append('target_url', targetUrl);

    try {
      // さっき作った /api/upload にデータを送る
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        setGeneratedUrl(data.cardUrl);
      } else {
        setError(`リンク作成に失敗しました: ${data.error || '不明なエラー'}`);
      }
    } catch (e) {
      setError('ネットワークエラーが発生しました。');
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '50px auto', padding: '20px', fontFamily: 'sans-serif' }}>
      <h1 style={{ fontSize: '24px', marginBottom: '20px', fontWeight: 'bold' }}>📱 Xカードメーカー (最終版)</h1>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {/* ファイル選択（iPhoneの写真フォルダに対応） */}
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: imageFile ? 'green' : 'black' }}>
            画像ファイルを選択してください (必須)
          </label>
          <input 
            type="file" 
            accept="image/*" 
            onChange={handleFileChange}
            style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
          {imageFile && <p style={{fontSize: '12px', marginTop: '5px'}}>選択中: {imageFile.name}</p>}
        </div>

        {/* 飛び先URL */}
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>飛び先のURL</label>
          <input 
            placeholder="例: https://youtube.com/watch?v=..." 
            value={targetUrl} onChange={(e) => setTargetUrl(e.target.value)}
            style={{ width: '100%', padding: '10px', fontSize: '16px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
        </div>

        {/* カードタイトル */}
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>カードのタイトル</label>
          <input 
            placeholder="例: この動画めっちゃ面白い！" 
            value={title} onChange={(e) => setTitle(e.target.value)}
            style={{ width: '100%', padding: '10px', fontSize: '16px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
        </div>

        {error && <p style={{ color: 'red', fontWeight: 'bold' }}>🚨 {error}</p>}

        <button 
          onClick={createLink}
          disabled={loading || !imageFile}
          style={{ marginTop: '10px', padding: '12px', background: loading ? '#aaa' : '#000', color: '#fff', fontSize: '16px', fontWeight: 'bold', cursor: loading ? 'not-allowed' : 'pointer', borderRadius: '5px', border: 'none' }}
        >
          {loading ? 'アップロード中...' : 'リンクを作成する'}
        </button>
      </div>

      {generatedUrl && (
        <div style={{ marginTop: '30px', padding: '20px', background: '#f0f9ff', border: '1px solid #bae6fd', borderRadius: '8px' }}>
          <p style={{ fontWeight: 'bold', color: '#0284c7', marginBottom: '10px' }}>🎉 リンクができました！</p>
          <p style={{ fontSize: '14px', marginBottom: '5px' }}>以下のURLをコピーしてXに貼り付けてください：</p>
          <textarea 
            readOnly 
            value={generatedUrl} 
            onClick={(e) => e.currentTarget.select()}
            style={{ width: '100%', height: '60px', padding: '10px', fontSize: '14px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
        </div>
      )}
    </div>
  );
}