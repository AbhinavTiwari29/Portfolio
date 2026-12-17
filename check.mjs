import { chromium } from "playwright";
const b = await chromium.launch({ channel: "msedge" });
try {
  const p = await b.newPage({
    viewport: { width: 1440, height: 950 },
    deviceScaleFactor: 0.5,
  });
  p.setDefaultTimeout(3500);
  p.on("pageerror", (e) => console.error(e));
  await p.goto("http://localhost:4173");
  await p.waitForTimeout(850);
  await p.screenshot({ path: "preview.png" });
  await p.getByText("View work").click();
  await p.waitForTimeout(700);
  await p.locator(".project-card").first().click();
  await p.waitForSelector(".study h1");
  await p.setViewportSize({ width: 375, height: 810 });
  for (const route of ["stack", "about", "", "contact"]) {
    await p.goto("http://localhost:4173/" + route);
    await p.waitForTimeout(700);
    console.log(
      route,
      await p.locator("h1").innerText(),
      await p.evaluate(() => document.body.scrollWidth),
    );
  }
  await p.fill("input[name=name]", "Test");
  await p.fill("input[name=email]", "test@example.com");
  await p.fill("textarea", "Example");
  console.log(await p.locator("form").evaluate((f) => f.checkValidity()));
} finally {
  await b.close();
}
