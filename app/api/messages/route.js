import { NextResponse } from 'next/server';

// In-memory store for MVP (Note: In Vercel serverless functions, this will reset! Use a DB for production.)
let messages = [
  { id: 1, text: 'Hello from the Vercel backend!', isMe: false, timestamp: new Date().toISOString() },
  { id: 2, text: 'I am ready to receive your messages!', isMe: false, timestamp: new Date().toISOString() },
];

export async function GET() {
  return NextResponse.json({ messages });
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { text, isMe } = body;
    
    if (!text) {
      return NextResponse.json({ error: 'Message text is required' }, { status: 400 });
    }

    const newMessage = {
      id: Date.now(),
      text,
      isMe: isMe ?? true,
      timestamp: new Date().toISOString()
    };

    messages.push(newMessage);

    // Simulate a bot reply
    setTimeout(() => {
      messages.push({
        id: Date.now() + 1,
        text: 'Received on the backend!',
        isMe: false,
        timestamp: new Date().toISOString()
      });
    }, 1000);

    return NextResponse.json({ message: 'Message created', data: newMessage }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
