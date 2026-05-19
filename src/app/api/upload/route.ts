import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { uploadImage, deleteImage } from '@/lib/cloudinary';
import { supabaseAdmin } from '@/lib/supabase';
import { ApiResponse } from '@/types';

// POST /api/upload - Upload image to Cloudinary and save to database
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user || (session.user as any).role !== 'admin') {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const formData = await req.formData();
    const file = formData.get('file') as File;
    const productId = formData.get('productId') as string;
    const isMain = formData.get('isMain') === 'true';

    if (!file) {
      return NextResponse.json(
        { success: false, error: 'No file provided' },
        { status: 400 }
      );
    }

    // Upload to Cloudinary
    const { url, publicId } = await uploadImage(file, 'vastrika/products');

    // Save to database
    let imageOrder = 0;
    if (!isMain) {
      const { data: images } = await supabaseAdmin
        .from('product_images')
        .select('order', { count: 'exact' })
        .eq('product_id', productId)
        .order('order', { ascending: false })
        .limit(1);

      imageOrder = (images?.length || 0) > 0 ? (images?.[0]?.order || 0) + 1 : 1;
    }

    const { data: image, error } = await supabaseAdmin
      .from('product_images')
      .insert([
        {
          product_id: productId,
          url,
          public_id: publicId,
          is_main: isMain,
          order: imageOrder,
        },
      ])
      .select()
      .single();

    if (error) throw error;

    const response: ApiResponse<{ url: string; publicId: string }> = {
      success: true,
      data: { url, publicId },
      message: 'Image uploaded successfully',
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error uploading image:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to upload image' },
      { status: 500 }
    );
  }
}

// DELETE /api/upload - Delete image from Cloudinary and database
export async function DELETE(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user || (session.user as any).role !== 'admin') {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(req.url);
    const imageId = searchParams.get('imageId');
    const publicId = searchParams.get('publicId');

    if (!imageId || !publicId) {
      return NextResponse.json(
        { success: false, error: 'Image ID and public ID required' },
        { status: 400 }
      );
    }

    // Delete from Cloudinary
    await deleteImage(publicId);

    // Delete from database
    const { error } = await supabaseAdmin
      .from('product_images')
      .delete()
      .eq('id', imageId);

    if (error) throw error;

    const response: ApiResponse<null> = {
      success: true,
      message: 'Image deleted successfully',
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error deleting image:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete image' },
      { status: 500 }
    );
  }
}
