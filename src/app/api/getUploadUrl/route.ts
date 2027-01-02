'use server';
import { NextRequest, NextResponse } from 'next/server';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

const s3Client = new S3Client({ region: process.env.AWS_REGION });
const BUCKET_NAME = process.env.S3_BUCKET_NAME!;

function getVersionedFilename(filename: string): string {
  const extIndex = filename.lastIndexOf('.');
  if (extIndex === -1) return filename;

  const base = filename.slice(0, extIndex);
  const ext = filename.slice(extIndex);

  const versionRegex = /-v(\d+)$/;
  const match = base.match(versionRegex);

  if (match) {
    const currentVersion = parseInt(match[1], 10);
    const newVersion = currentVersion + 1;
    const baseWithoutVersion = base.replace(versionRegex, '');
    return `${baseWithoutVersion}-v${newVersion}${ext}`;
  } else {
    return `${base}-v2${ext}`;
  }
}

export async function POST(req: NextRequest) {
  try {
    const { folder, fileName, fileType } = await req.json();

    if (!folder || !fileName || !fileType) {
      return NextResponse.json(
        { error: 'Missing folder, fileName, or fileType' },
        { status: 400 }
      );
    }

    const versionedFileName = getVersionedFilename(fileName);
    const s3Key = `${folder}/${versionedFileName}`;

    const putCommand = new PutObjectCommand({
      Bucket: BUCKET_NAME,
      Key: s3Key,
      ContentType: fileType,
    });

    const uploadUrl = await getSignedUrl(s3Client, putCommand, { expiresIn: 600 });
    const publicUrl = `https://${BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${s3Key}`;

    return NextResponse.json({ uploadUrl, publicUrl });
  } catch (error: any) {
    console.error('Error in getUploadUrl:', error);
    return NextResponse.json(
      { error: error.message || 'Unknown error' },
      { status: 500 }
    );
  }
}
