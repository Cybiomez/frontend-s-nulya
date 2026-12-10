import { NextResponse } from "next/server";
import { exportNoteToMarkdown, getFileName } from "@/lib/export";

export async function GET(request: Request, { params }: { params: { id: string } }) {
  const markdown = await exportNoteToMarkdown(params.id);
  const title = markdown.split("\n")[0].replace("# ", "");

  return new NextResponse(markdown, {
    headers: {
      "Content-Type": "text/markdown",
      "Content-Disposition": `attachment; filename="${getFileName(title)}"`,
    },
  });
}
