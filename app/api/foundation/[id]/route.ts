import { audioDatabase } from '../../../../lib/audio-assets/storage';
import { defaultModule, lessonEditorSchema } from '../../../../lib/foundation/editor';

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const base = defaultModule(id);
  if (!base) return new Response(null, { status: 404 });
  const db = audioDatabase();
  let content = base;
  if (db) {
    try {
      const [row] = await db`SELECT published FROM inamelo.foundation_module_drafts WHERE module_id = ${id}`;
      const checked = lessonEditorSchema.safeParse(row?.published);
      if (checked.success) content = checked.data;
    } catch { /* Bundled lessons work without a database. */ }
  }
  return Response.json(content, { headers: { 'Cache-Control': 'no-store' } });
}
