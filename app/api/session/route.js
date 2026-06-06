import { NextResponse } from 'next/server';

export async function GET(req) {
  const cookie = req.cookies.get('session');
  if (cookie) {
    return NextResponse.json({ loggedIn: true }, { status: 200 });
  }
  return NextResponse.json({ loggedIn: false }, { status: 401 });
}
