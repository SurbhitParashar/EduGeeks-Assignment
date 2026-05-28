import { NextResponse } from 'next/server';
import { db } from '@/lib/firebase';
import { collection, addDoc } from 'firebase/firestore';

function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : 'Something went wrong';
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Validate required fields
    if (!body.name || !body.email) {
      return NextResponse.json(
        { success: false, error: 'Name and email are required' },
        { status: 400 }
      );
    }

    const docRef = await addDoc(collection(db, 'students'), {
      ...body,
      createdAt: new Date().toISOString(),
    });

    // Send notification (non-blocking)
    try {
      await fetch(new URL('/api/notify', req.url), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      });
    } catch (notifyError) {
      console.log('Notification error:', notifyError);
    }

    return NextResponse.json({
      success: true,
      id: docRef.id,
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { success: false, error: getErrorMessage(error) },
      { status: 500 }
    );
  }
}
