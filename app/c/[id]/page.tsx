// app/c/[id]/page.tsx
import { supabase } from '@/lib/supabase';
import { Metadata } from 'next';

type Props = {
  params: { id: string }
};

// 1. Xのクローラーがアクセスした時にメタタグを動的に生成する
export async function generateMetadata(
  { params }: Props
): Promise<Metadata> {
  const id = params.id;

  // DBからカード情報を取得
  const { data: card } = await supabase
    .from('cards')
    .select('*')
    .eq('id', id)
    .single();

  if (!card) {
    return {
      title: 'Card Not Found',
    };
  }

  return {
    title: card.title,
    openGraph: {
      title: card.title,
      url: card.target_url,
      images: card.image_url ? [{ url: card.image_url }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: card.title,
      images: card.image_url ? [card.image_url] : [],
    },
  };
}

// 2. 人間がアクセスした時のリダイレクト処理
export default async function CardPage({ params }: Props) {
  const { data: card } = await supabase
    .from('cards')
    .select('target_url')
    .eq('id', params.id)
    .single();

  if (!card) {
    return <div>リンクが見つかりませんでした。</div>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100vh', fontFamily: 'sans-serif' }}>
      <h1 style={{ fontSize: '20px', fontWeight: 'bold' }}>転送中...</h1>
      <p style={{ color: '#666', marginTop: '10px' }}>本来のページへ移動しています。</p>
      
      {card.target_url && (
        <>
          <script
            dangerouslySetInnerHTML={{
              __html: `setTimeout(() => { window.location.href = "${card.target_url}"; }, 500);`,
            }}
          />
          <div style={{ marginTop: '20px' }}>
             <a href={card.target_url} style={{ color: '#0070f3', textDecoration: 'underline' }}>
               自動で移動しない場合はこちらをクリック
             </a>
          </div>
        </>
      )}
    </div>
  );
}