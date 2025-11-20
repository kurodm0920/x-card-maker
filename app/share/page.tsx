// app/share/page.tsx
import { Metadata } from 'next';

type Props = {
  searchParams: { [key: string]: string | string[] | undefined }
};

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const title = (searchParams.title as string) || 'No Title';
  const imageUrl = (searchParams.img as string) || '';
  
  return {
    title: title,
    openGraph: {
      title: title,
      images: imageUrl ? [imageUrl] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: title,
      images: imageUrl ? [imageUrl] : [],
    },
  };
}

export default function SharePage({ searchParams }: Props) {
  const targetUrl = searchParams.url as string;

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
      <h1>転送中...</h1>
      {targetUrl && (
        <script
          dangerouslySetInnerHTML={{
            __html: `window.location.href = "${targetUrl}"`,
          }}
        />
      )}
    </div>
  );
}