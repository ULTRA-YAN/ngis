import mjml2html from "mjml";

export interface CompileResult {
  html: string;
  errors: Array<{ message: string; tagName: string; line: number }>;
}

export function compileMjml(mjmlContent: string): CompileResult {
  const result = mjml2html(mjmlContent, {
    validationLevel: "soft",
    minify: true,
    keepComments: false,
  });

  return {
    html: result.html,
    errors: result.errors.map((e) => ({
      message: e.message,
      tagName: e.tagName,
      line: e.line,
    })),
  };
}

/**
 * Replace {{placeholder}} variables in an MJML template with actual values.
 * Escapes HTML entities in values to prevent XSS.
 */
export function interpolateTemplate(
  template: string,
  variables: Record<string, string>
): string {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => {
    const value = variables[key] ?? "";
    return escapeHtml(value);
  });
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
