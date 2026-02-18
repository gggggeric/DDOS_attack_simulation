import { NextResponse } from 'next/server';

export async function GET() {
    // Simulate a heavy server-side task with a 500ms delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    return NextResponse.json({
        message: "Stress test endpoint processed",
        timestamp: new Date().toISOString(),
        status: "success"
    });
}
