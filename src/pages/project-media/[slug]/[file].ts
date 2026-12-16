import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import type { APIRoute, GetStaticPaths } from 'astro';
import { projects } from '../../../portfolio';

const types = new Map([
  ['.avif', 'image/avif'], ['.gif', 'image/gif'], ['.jpeg', 'image/jpeg'],
  ['.jpg', 'image/jpeg'], ['.png', 'image/png'], ['.webp', 'image/webp'],
  ['.mp4', 'video/mp4'], ['.webm', 'video/webm'], ['.vtt', 'text/vtt'],
]);

export const getStaticPaths = (() => projects.flatMap((project) => {
  const files = new Set([
    project.cover?.image,
    ...(project.gallery?.map((picture) => picture.image) ?? []),
    ...(project.videos?.flatMap((video) => 'file' in video ? [video.file, video.poster, video.captions] : []) ?? []),
  ]);
  return [...files].filter((file): file is string => Boolean(file)).map((file) => {
    const type = types.get(file.slice(file.lastIndexOf('.')).toLowerCase());
    if (!type || !/^[a-z0-9][a-z0-9._-]*$/i.test(file)) {
      throw new Error(`Invalid media filename for ${project.slug}: ${file}`);
    }
    return { params: { slug: project.slug, file }, props: { type } };
  });
})) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ params, props }) => {
  const path = resolve('src/projects', params.slug!, 'media', params.file!);
  const body = await readFile(path);
  return new Response(new Uint8Array(body), { headers: { 'Content-Type': props.type } });
};
