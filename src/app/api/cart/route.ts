import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { supabaseAdmin } from '@/lib/supabase';
import { authOptions } from '@/lib/auth';
import { ApiResponse, CartItem } from '@/types';

// GET /api/cart
export async function GET(_req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Get user ID from email
    const { data: userData } = await supabaseAdmin
      .from('users')
      .select('id')
      .eq('email', session.user.email)
      .single();

    if (!userData) {
      return NextResponse.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      );
    }

    const { data: cartItems, error } = await supabaseAdmin
      .from('cart_items')
      .select(`
        *,
        products (*)
      `)
      .eq('user_id', userData.id);

    if (error) throw error;

    const totalPrice = cartItems?.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    ) || 0;

    const response: ApiResponse<{ items: CartItem[]; total: number }> = {
      success: true,
      data: {
        items: cartItems || [],
        total: totalPrice,
      },
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error fetching cart:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch cart' },
      { status: 500 }
    );
  }
}

// POST /api/cart (Add item to cart)
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await req.json();

    // Get user ID
    const { data: userData } = await supabaseAdmin
      .from('users')
      .select('id')
      .eq('email', session.user.email)
      .single();

    if (!userData) {
      return NextResponse.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      );
    }

    // Check if item already in cart
    const { data: existingItem } = await supabaseAdmin
      .from('cart_items')
      .select()
      .eq('user_id', userData.id)
      .eq('product_id', body.productId)
      .eq('selected_color', body.selectedColor)
      .eq('selected_size', body.selectedSize)
      .single();

    if (existingItem) {
      // Update quantity
      const { data: updated, error } = await supabaseAdmin
        .from('cart_items')
        .update({
          quantity: existingItem.quantity + body.quantity,
          updated_at: new Date().toISOString(),
        })
        .eq('id', existingItem.id)
        .select()
        .single();

      if (error) throw error;

      return NextResponse.json({
        success: true,
        data: updated,
        message: 'Cart updated',
      });
    }

    // Add new item
    const { data: cartItem, error } = await supabaseAdmin
      .from('cart_items')
      .insert([
        {
          user_id: userData.id,
          product_id: body.productId,
          quantity: body.quantity,
          selected_color: body.selectedColor,
          selected_size: body.selectedSize,
          price: body.price,
        },
      ])
      .select()
      .single();

    if (error) throw error;

    const response: ApiResponse<CartItem> = {
      success: true,
      data: cartItem,
      message: 'Item added to cart',
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error adding to cart:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to add item to cart' },
      { status: 500 }
    );
  }
}
