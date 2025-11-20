// app/api/upload/route.ts
import { supabase } from '@/lib/supabase';
import { nanoid } from 'nanoid';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('image') as File;
    const title = formData.get('title') as string;
    const targetUrl = formData.get('target_url') as string;

    if (!file) {
      return new Response(JSON.stringify({ error: '画像ファイルがありません' }), { status: 400 });
    }

    // 1. 画像ファイルをSupabase Storageにアップロード
    const fileExt = file.name.split('.').pop();
    const fileName = `${nanoid()}.${fileExt}`;
    
    const buffer = Buffer.from(await file.arrayBuffer());

    const { error: uploadError } = await supabase.storage
      .from('images') 
      .upload(fileName, buffer, {
        cacheControl: '3600',
        upsert: false,
        contentType: file.type,
      });

    if (uploadError) {
      console.error('Storage Upload Error:', uploadError);
      return new Response(JSON.stringify({ error: '画像の保存に失敗しました' }), { status: 500 });
    }

    // 2. アップロードした画像の公開URLを取得
    const { data: publicUrlData } = supabase.storage
      .from('images')
      .getPublicUrl(fileName);
    
    const imageUrl = publicUrlData.publicUrl;

    // 3. データベースに短縮URLの情報を保存
    const shortId = nanoid(8); 
    
    const { error: dbError } = await supabase
      .from('cards')
      .insert([{ 
        id: shortId, 
        title: title, 
        target_url: targetUrl, 
        image_url: imageUrl 
      }]);

    if (dbError) {
      console.error('Database Insert Error:', dbError);
      return new Response(JSON.stringify({ error: 'DBへの保存に失敗しました' }), { status: 500 });
    }

    // 4. 短縮URLを返す
    return new Response(JSON.stringify({ 
      cardUrl: `${request.headers.get('origin')}/c/${shortId}` 
    }), { status: 200 });

  } catch (e) {
    console.error('Caught error:', e);
    return new Response(JSON.stringify({ error: '予期せぬエラー' }), { status: 500 });
  }
}