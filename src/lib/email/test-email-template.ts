export function buildTestEmailHtml(signatureHtml: string): string {
  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8" /></head>
<body style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#333;max-width:600px;margin:0 auto;padding:20px;">
  <p>Hi there,</p>
  <p>This is a test email from <strong>SigCraft</strong> to preview how your email signature looks in a real inbox.</p>
  <p>If you&rsquo;re happy with how it looks, head back to the editor and copy the HTML into your email client settings.</p>
  <p>Best regards,</p>
  <hr style="border:none;border-top:1px solid #e5e7eb;margin:20px 0;" />
  ${signatureHtml}
</body>
</html>`;
}
