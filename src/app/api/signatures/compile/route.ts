import { NextResponse } from "next/server";
import { compileMjml, interpolateTemplate } from "@/lib/mjml/compile";
import { z } from "zod";

export const runtime = "nodejs";

const requestSchema = z.object({
  mjml: z.string().min(1),
  variables: z.record(z.string(), z.string()).optional(),
});

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid request", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { mjml, variables } = parsed.data;

  // Interpolate variables if provided
  const processedMjml = variables ? interpolateTemplate(mjml, variables) : mjml;

  // Compile MJML to HTML
  const result = compileMjml(processedMjml);

  if (result.errors.length > 0) {
    console.warn("MJML compilation warnings:", result.errors);
  }

  return NextResponse.json({
    html: result.html,
    errors: result.errors,
  });
}
