import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { supabaseAdmin } from '@/lib/supabase';
import { authOptions } from '@/lib/auth';
import { ApiResponse, Product } from '@/types';

// GET /api/products
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category');
    const featured = searchParams.get('featured');
    const trending = searchParams.get('trending');
    const page = parseInt(searchParams.get('page') || '1');
    const pageSize = 12;

    let query = supabaseAdmin.from('products').select('*', { count: 'exact' });

    if (category) {
      query = query.eq('category_id', category);
    }

    if (featured === 'true') {
      query = query.eq('is_featured', true);
    }

    if (trending === 'true') {
      query = query.eq('is_trending', true);
    }

    const { data: products, count, error } = await query
      .range((page - 1) * pageSize, page * pageSize - 1)
      .order('created_at', { ascending: false });

    if (error) throw error;

    const response: ApiResponse<{ products: Product[]; total: number }> = {
      success: true,
      data: {
        products: products || [],
        total: count || 0,
      },
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch products' },
      { status: 500 }
    );
  }
}

// POST /api/products (Admin only)
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user || (session.user as any).role !== 'admin') {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await req.json();

    const { data: product, error } = await supabaseAdmin
      .from('products')
      .insert([
        {
          name: body.name,
          description: body.description,
          price: body.price,
          original_price: body.originalPrice,
          discount: body.discount,
          category_id: body.categoryId,
          sizes: body.sizes,
          colors: body.colors,
          stock: body.stock,
          is_featured: body.isFeatured,
          is_trending: body.isTrending,
        },
      ])
      .select()
      .single();

    if (error) throw error;

    const response: ApiResponse<Product> = {
      success: true,
      data: product,
      message: 'Product created successfully',
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error creating product:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create product' },
      { status: 500 }
    );
  }
}
