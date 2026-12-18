import { expect, test, type Page } from "@playwright/test";
import { toInboundLead } from "@/lib/producer-os";
import { QUOTE_INTERESTS, validateQuote } from "@/lib/quote";
import { TOPICS } from "@/lib/contact";

const IUL = "Indexed Universal Life (IUL)";
const IUL_PATH = "/indexed-universal-life";

async function noHorizontalScroll(page: Page) {
  const { sw, cw } = await page.evaluate(() => ({
    sw: document.documentElement.scrollWidth,
    cw: document.documentElement.clientWidth,
  }));
  expect(sw).toBeLessThanOrEqual(cw);
}

test.describe("Family Protection is replaced by IUL", () => {
  test("no page or form option still mentions Family Protection", async ({ page }) => {
    for (const path of ["/", "/contact", IUL_PATH, "/credentials", "/schedule"]) {
      await page.goto(path);
      // The removed product's name (Whole Life copy may still say "long-term family protection").
      await expect(page.locator("body")).not.toContainText("Family Protection");
      expect(await page.locator('meta[name="description"]').getAttribute("content")).not.toMatch(
        /Family Protection/,
      );
    }
    await page.goto("/");
    await expect(page.locator("#q-interest option")).toContainText([IUL]);
    await page.goto("/contact");
    await expect(page.locator("#topic option")).toContainText([IUL]);
  });

  test("the IUL coverage row explains IUL, preselects the form and links to the guide", async ({
    page,
  }) => {
    await page.goto("/");
    const row = page.locator(".coverage-list > li").filter({ hasText: IUL });
    await expect(row.locator("h3")).toHaveText(IUL);
    await row.locator("summary").click();
    await row.getByRole("link", { name: /Explore Your IUL Options/ }).click();
    await expect(page.locator("#q-interest")).toHaveValue(IUL);
    await row.getByRole("link", { name: /Read the full IUL guide/ }).click();
    await expect(page).toHaveURL(new RegExp(`${IUL_PATH}$`));
    await expect(page.locator("h1")).toHaveText("Protect your future. Build for what's next.");
  });

  test("ProducerOS and email receive the IUL product interest label", () => {
    expect(QUOTE_INTERESTS).toContain(IUL);
    expect(QUOTE_INTERESTS).not.toContain("Family Protection");
    expect(TOPICS).toContain(IUL);
    const r = validateQuote({
      firstName: "Jane",
      lastName: "Doe",
      phone: "(602) 555-0100",
      email: "jane@example.com",
      state: "Arizona",
      interest: IUL,
      consent: true,
    });
    if (!r.ok) throw new Error(r.error);
    expect(toInboundLead(r.data, new Date())).toMatchObject({ product_interest: IUL });
    expect(validateQuote({ interest: "Family Protection" })).toMatchObject({ ok: false });
  });
});

test.describe("IUL page", () => {
  test("explains IUL with the required balance and disclosures", async ({ page }) => {
    const res = await page.goto(IUL_PATH);
    expect(res!.status()).toBe(200);
    await expect(page).toHaveTitle(/Indexed Universal Life \(IUL\) Insurance/);
    await expect(page.locator("h1")).toHaveText("Protect your future. Build for what's next.");
    await expect(page.locator(".page-hero")).toContainText(
      "Indexed Universal Life combines permanent life insurance protection with the potential to build cash value linked to the performance of a market index.",
    );
    for (const q of await page.locator(".faq-item summary").all()) await q.click();
    const text = await page.locator("main").innerText();
    for (const s of [
      "Permanent life insurance protection",
      "Tax-deferred cash value growth potential",
      "Index-linked interest crediting",
      "Flexible premium payments",
      "Potential access to cash value",
      "Your money is not invested in the market",
      "Cap",
      "Participation rate",
      "A 0% floor does not prevent these charges from reducing your cash value",
      "it can lapse",
      "Policy loans and withdrawals reduce the cash value and death benefit",
      "Not automatically",
      "IUL isn't right for everyone",
      "not a direct investment in the stock market",
      "claims-paying ability",
    ])
      expect(text, `IUL page should say "${s}"`).toContain(s);
    // The request form's own coverage-range options ("$25,000 – …") are not IUL claims.
    const formText = await page.locator(".form-card").innerText();
    const lower = text.replace(formText, "").toLowerCase();
    for (const banned of [
      "tax-free retirement",
      "tax-free income",
      "guaranteed growth",
      "guaranteed retirement",
      "risk-free",
      "no risk",
      "never lose",
      "can't lose money",
      "is right for everyone",
      "$",
      "%/year",
      "illustrated at",
      "licensed nationwide",
    ])
      expect(lower, `IUL page must not say "${banned}"`).not.toContain(banned);
    await noHorizontalScroll(page);
  });

  test("FAQ answers the IUL questions and is described for search", async ({ page }) => {
    await page.goto(IUL_PATH);
    const qs = page.locator(".faq-item summary");
    for (const q of [
      "What is Indexed Universal Life insurance?",
      "How is IUL different from term and whole life insurance?",
      "Can an IUL policy lose cash value?",
      "How do I know if IUL is right for me?",
    ])
      await expect(qs.filter({ hasText: q })).toHaveCount(1);
    await qs.first().click();
    await expect(page.locator(".faq-item").first().locator("p").first()).toBeVisible();
    const ld = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(ld.some((j) => JSON.parse(j)["@type"] === "FAQPage")).toBe(true);
    expect(await page.locator('link[rel="canonical"]').getAttribute("href")).toMatch(
      new RegExp(`${IUL_PATH}$`),
    );
  });

  test("Explore Your IUL Options leads to a form preselected for IUL that submits", async ({
    page,
  }) => {
    const bodies: Record<string, unknown>[] = [];
    await page.route("/api/quote", (r) => {
      bodies.push(r.request().postDataJSON());
      return r.fulfill({ json: { ok: true } });
    });
    await page.goto(IUL_PATH);
    await page
      .locator(".page-hero")
      .getByRole("link", { name: "Explore Your IUL Options" })
      .click();
    await expect(page).toHaveURL(/#request$/);
    await expect(page.locator("#q-interest")).toHaveValue(IUL);
    await page.fill("#q-firstName", "Jane");
    await page.fill("#q-lastName", "Doe");
    await page.fill("#q-phone", "(602) 555-0100");
    await page.fill("#q-email", "jane@example.com");
    await page.selectOption("#q-state", "Arizona");
    await page.locator("#q-consent").check();
    await expect(page.locator("#q-sms-no")).toBeChecked();
    await page.locator(".quote-form button[type=submit]").click();
    await expect(page.getByText("Thanks — your request has been received.")).toBeVisible();
    expect(bodies).toHaveLength(1);
    expect(bodies[0]).toMatchObject({ interest: IUL, smsConsent: false });
    expect(new URL(String(bodies[0].pageUrl)).pathname).toBe(IUL_PATH);
  });
});

test.describe("links and discoverability", () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "crawl runs once");
  });

  test("sitemap lists the IUL page and every internal link resolves", async ({ page, request }) => {
    const sitemap = await (await request.get("/sitemap.xml")).text();
    expect(sitemap).toContain(`${IUL_PATH}</loc>`);
    const seen = new Set<string>();
    for (const path of [
      "/",
      IUL_PATH,
      "/contact",
      "/credentials",
      "/schedule",
      "/privacy",
      "/terms",
    ]) {
      await page.goto(path);
      const hrefs = await page
        .locator("a[href]")
        .evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).getAttribute("href")!));
      for (const href of hrefs) {
        if (!href.startsWith("/") || href.startsWith("//")) continue;
        const [p, hash] = href.split("#");
        const target = p || path;
        if (!seen.has(target)) {
          seen.add(target);
          expect((await request.get(target)).status(), `${href} on ${path}`).toBeLessThan(400);
        }
        if (hash) {
          await page.goto(target);
          await expect(page.locator(`[id="${hash}"]`), `${href} on ${path}`).toHaveCount(1);
          await page.goto(path);
        }
      }
    }
  });
});

test.describe("recommended enhancements", () => {
  test("navigation reaches the IUL guide and the FAQ", async ({ page }) => {
    // The hamburger menu is used below 1024px; the desktop nav above it.
    const nav = async () => {
      const toggle = page.locator(".menu-toggle");
      if (await toggle.isVisible()) {
        await toggle.click();
        await expect(page.locator("#mobile-menu")).toBeVisible();
        return page.locator("#mobile-menu");
      }
      return page.locator("header nav").first();
    };
    await page.goto("/");
    await (await nav()).getByRole("link", { name: "IUL", exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`${IUL_PATH}$`));
    await page.goto("/contact");
    await (await nav()).getByRole("link", { name: "FAQ", exact: true }).click();
    await expect(page).toHaveURL(/\/#faq$/);
    await expect(page.locator("#faq h2")).toBeInViewport();
    await noHorizontalScroll(page);
  });

  test("homepage FAQ, three-step process and direct-agent positioning", async ({ page }) => {
    await page.goto("/");
    const faq = page.locator("#faq");
    for (const q of [
      "What is Indexed Universal Life insurance?",
      "Can an IUL policy lose cash value?",
      "What is final expense insurance?",
      "How much life insurance do I need?",
    ])
      await expect(faq.locator("summary").filter({ hasText: q })).toHaveCount(1);
    const ld = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(ld.some((j) => JSON.parse(j)["@type"] === "FAQPage")).toBe(true);
    await expect(page.locator("#request .steps strong")).toHaveText([
      "Discuss your goals",
      "Compare options",
      "Apply for coverage",
    ]);
    await expect(page.locator("#about")).toContainText("You work directly with me");
  });
});
