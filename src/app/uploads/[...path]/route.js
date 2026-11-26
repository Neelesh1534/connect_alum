import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

// MIME type map for common upload file types
const MIME_TYPES = {
    '.pdf':  'application/pdf',
    '.doc':  'application/msword',
    '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    '.jpg':  'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png':  'image/png',
    '.gif':  'image/gif',
    '.webp': 'image/webp',
    '.txt':  'text/plain',
    '.mp3':  'audio/mpeg',
    '.mp4':  'video/mp4',
    '.webm': 'audio/webm',
};

export async function GET(request, context) {
    try {
        const params = await context.params;
        // params.path is an array, e.g. ['ANKUSH-123.pdf']
        const filePath = params?.path?.join('/');
        if (!filePath) {
            return NextResponse.json({ error: 'No file specified' }, { status: 400 });
        }

        // Resolve absolute path and guard against path traversal attacks
        const uploadsDir = path.join(process.cwd(), 'uploads');
        const absolutePath = path.resolve(uploadsDir, filePath);

        // Security: ensure the resolved path stays within the uploads directory
        if (!absolutePath.startsWith(uploadsDir)) {
            return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
        }

        if (!fs.existsSync(absolutePath)) {
            return NextResponse.json({ error: 'File not found' }, { status: 404 });
        }

        const fileBuffer = fs.readFileSync(absolutePath);
        const ext = path.extname(filePath).toLowerCase();
        const mimeType = MIME_TYPES[ext] || 'application/octet-stream';
        const fileName = path.basename(filePath);

        // Inline for images/PDFs so browser previews them; attachment for everything else
        const isInline = mimeType.startsWith('image/') || mimeType === 'application/pdf';
        const disposition = isInline ? `inline; filename="${fileName}"` : `attachment; filename="${fileName}"`;

        return new Response(fileBuffer, {
            status: 200,
            headers: {
                'Content-Type': mimeType,
                'Content-Disposition': disposition,
                'Cache-Control': 'public, max-age=31536000, immutable',
            },
        });
    } catch (error) {
        console.error('Error serving upload file:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
