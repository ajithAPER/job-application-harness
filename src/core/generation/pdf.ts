import puppeteer from "puppeteer";

export async function htmlToPdf(html: string): Promise<Buffer> {
  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  try {
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: "networkidle0" });
    const pdf = await page.pdf({
      format: "Letter",
      printBackground: true,
      margin: { top: "0.55in", bottom: "0.55in", left: "0.6in", right: "0.6in" },
    });
    return Buffer.from(pdf);
  } finally {
    await browser.close();
  }
}
