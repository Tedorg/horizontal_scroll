import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

// Contentful content type -> route to refresh
const PATHS_BY_CONTENT_TYPE = {
  journal: "/journal",
  work: "/work",
  glossary: "/glossary",
};

export async function POST(req) {
  const secret = new URL(req.url).searchParams.get("secret");
  if (!process.env.REVALIDATE_SECRET || secret !== process.env.REVALIDATE_SECRET) {
    return NextResponse.json({ message: "Invalid secret" }, { status: 401 });
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: "Invalid JSON payload" }, { status: 400 });
  }

  const contentType = body?.sys?.contentType?.sys?.id;
  const path = PATHS_BY_CONTENT_TYPE[contentType];

  if (path) {
    revalidatePath(path);
  } else {
    // Unknown type, assets, or "info" (used by the shared layout): refresh every page.
    revalidatePath("/", "layout");
  }

  return NextResponse.json({ revalidated: true, contentType: contentType ?? null, path: path ?? "/ (layout)" });
}
