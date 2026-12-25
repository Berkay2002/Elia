import { test, expect, type Page } from "@playwright/test";

test.beforeEach(async ({ context, baseURL }, info) => {
  if (!info.title.startsWith("cookie choices")) {
    await context.addInitScript(() => localStorage.setItem("ea-analytics-v1", "no"));
  }
  // Keep the tests offline except for the local build. Never deliver a real enquiry.
  await context.route("**/*", route => {
    const url = new URL(route.request().url());
    return url.origin === baseURL && url.pathname !== "/api/contact" ? route.continue() : route.abort();
  });
});

test("cookie choices gate analytics and allow withdrawal", async ({ page, context }, info) => {
  let loads = 0;
  await page.route("https://www.googletagmanager.com/**", route => {
    loads++;
    return route.fulfill({ contentType: "application/javascript", body: 'document.cookie = "_ga=test; Path=/";' });
  });
  await page.goto("/");
  const settings = page.getByRole("button", { name: "Cookieinställningar" });
  const deny = page.getByRole("button", { name: "Endast nödvändiga" });
  await expect(deny).toBeVisible();
  if (process.env.MOBILE_PREVIEW) await page.screenshot({path: info.outputPath("cookies.jpg")});
  await page.getByRole("link", {name: "Läs mer om cookies"}).tap();
  await expect(page).toHaveURL(/\/cookies$/);
  await expect(deny).toBeHidden();
  await expect(page.getByText("_ga_7STCNP3FM8", {exact: true})).toBeVisible();
  expect(await page.evaluate(() => localStorage.getItem("ea-analytics-v1"))).toBeNull();
  await page.getByRole("button", {name: "Välj eller ändra cookies"}).tap();
  await deny.tap();
  await page.reload({waitUntil:"networkidle"});
  await expect(deny).toBeHidden();
  expect(loads).toBe(0);
  await settings.tap();
  await page.getByRole("button", { name: "Acceptera alla" }).tap();
  const script = page.locator('head script[src="https://www.googletagmanager.com/gtm.js?id=GTM-MHW46N94"]');
  await expect(script).toHaveCount(1);
  await expect.poll(() => page.evaluate(() => document.cookie)).toContain("_ga=test");
  await page.locator('footer a[href="/om-oss"]:visible').first().tap();
  await expect(page).toHaveURL(/om-oss$/);
  expect(loads).toBe(1);
  await page.reload({ waitUntil:"networkidle" });
  await expect(script).toHaveCount(1);
  expect(loads).toBe(2);
  await settings.tap();
  await Promise.all([page.waitForEvent("load"), deny.tap()]);
  await expect(script).toHaveCount(0);
  expect((await context.cookies()).some(cookie => cookie.name === "_ga")).toBe(false);
  expect(loads).toBe(2);
});

test("page widths and mobile controls", async ({ page, request }, info) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => new URL(match[1]).pathname);
  expect(paths.length).toBeGreaterThan(40);
  const widths = info.project.name === "webkit" ? [390, 430] : [320, 360, 768];
  // The pages reserve room for every photo, so the server need not scale hundreds of them for this.
  await page.route("**/_next/image?**", route =>
    route.fulfill({contentType: "image/svg+xml", body: '<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/>'}));
  for (const path of paths) {
    await page.goto(path, {waitUntil: "domcontentloaded"});
    await page.locator("main h1").waitFor();
    await page.evaluate(() => document.fonts.ready);
    if (path === "/om-oss") await expect(page.locator("main header img")).toHaveCount(0);
    for (const width of widths) {
      await page.setViewportSize({ width, height: width === 320 ? 568 : 844 });
      const issues = await page.evaluate(() => {
        const root = document.documentElement;
        const overflow = root.scrollWidth - root.clientWidth;
        const clipped = [...document.querySelectorAll("h1,h2,h3,button,p,blockquote,form,a")].filter(el =>
          el.clientWidth && el.scrollWidth > el.clientWidth + 2 && !el.closest('[aria-hidden="true"]') &&
          !el.classList.contains("sr-only") && el.clientWidth > 5
        ).map(el => el.textContent?.slice(0, 40));
        const outside = [...document.querySelectorAll("h1,h2,h3,button,p,blockquote,form,a")].filter(el => {
          const box = el.getBoundingClientRect();
          return box.width > 5 && (box.left < -2 || box.right > root.clientWidth + 2)
            && !el.closest('[aria-hidden="true"]')
            // The previews below a photo are meant to be scrolled sideways.
            && !el.closest("[data-scroll-row]");
        }).map(el => el.textContent?.slice(0,40));
        return {overflow, clipped, outside};
      });
      expect.soft(issues, path + " at " + width).toEqual({overflow: 0, clipped: [], outside: []});
    }
  }
});

test("keyboard users can skip the menu", async ({page}) => {
  await page.goto("/projekt", {waitUntil:"networkidle"});
  const skip = page.getByRole("link", {name:"Hoppa till innehållet"});
  await expect(skip).not.toBeInViewport();
  await skip.focus();
  await expect(skip).toBeInViewport({ratio:1});
  await page.keyboard.press("Enter");
  await expect(page.locator("#innehall")).toBeFocused();
  await expect(skip).not.toBeInViewport();
});

test("mobile visual samples", async ({ page }, info) => {
  test.skip(!process.env.MOBILE_PREVIEW, "Optional screenshots");
  for (const [name, path] of Object.entries({
    home:"/", quote:"/kontakt", brf:"/kontakt?kund=brf", projects:"/projekt", project:"/projekt/nytt-golv",
    services:"/tjanster", bathroom:"/tjanster/badrumsrenovering", area:"/omraden/lidingo",
    about:"/om-oss", jobs:"/jobb/snickare-stockholm", kitchen:"/tjanster/koksrenovering",
  })) {
    await page.goto(path);
    if (name === "brf") await expect(page.getByRole("radio", {name:"BRF"})).toBeChecked();
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({path: info.outputPath(name+".jpg"),quality:84, animations:"disabled"});
  }
  await page.getByRole("button",{name:"Öppna meny"}).tap();
  await page.getByRole("dialog").waitFor();
  await page.screenshot({path: info.outputPath("menu.jpg"),quality:84, animations:"disabled"});
  await page.setViewportSize({width:1366,height:850});
  for (const [file, path] of Object.entries({wideAbout:"/om-oss",wideProject:"/projekt/nytt-golv",wideQuote:"/kontakt"})) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({path:info.outputPath(file+".jpg"),quality:84,animations:"disabled"});
  }
  await page.setViewportSize({width:320,height:568});
  for (const [file, path] of Object.entries({small:"/kontakt", first:"/", narrow:"/projekt", narrowAbout:"/om-oss"})) {
    await page.goto(path, {waitUntil:"networkidle"});
    await page.screenshot({path:info.outputPath(file+".jpg"),quality:85,animations:"disabled"});
  }
});


test("mobile menu to company quote, validation, photos, retry and receipt", async ({page}) => {
  await page.goto("/", {waitUntil:"networkidle"});
  await page.getByRole("button", {name:"Öppna meny"}).tap();
  await page.getByRole("dialog").getByRole("link", {name:"Tjänster"}).tap();
  await page.getByRole("navigation", {name:"Välj kundtyp"}).getByText("Företag").tap();
  await page.locator('a[href="/tjanster/renovering-ombyggnad?kund=foretag"]').first().tap();
  await page.locator('main a[href="/kontakt?tjanst=renovering-ombyggnad&kund=foretag"]').first().tap();
  const form = page.locator("form#offert");
  const submit = form.getByRole("button", {name:"Skicka förfrågan"});
  await expect(form.getByRole("radio", {name:"Företag"})).toBeChecked();
  await expect(form.getByRole("checkbox", {name:"Renovering"})).toBeChecked();
  await form.getByText("BRF", {exact:true}).tap();
  await expect(form.getByRole("radio", {name:"BRF"})).toBeChecked();
  await submit.tap();
  await expect(page.locator("#message")).toBeFocused();
  const message = "Vi vill renovera vår föreningslokal i Haninge.";
  await page.locator("#message").fill(message);
  await page.locator("#name").fill("Test Testsson");
  await page.locator("#email").fill("test@gmial.com");
  await page.getByRole("button", {name:"Menade du test@gmail.com?"}).tap();
  await expect(page.locator("#email")).toHaveValue("test@gmail.com");
  await expect(page.locator("#phone")).toBeFocused();
  await page.locator("#email").fill("test@example.com");
  await form.locator('input[type="file"]').setInputFiles("public/images/projects/altan-arbete/04.jpg");
  for (const suffix of ["#bilder", ""]) {
    const path = "/integritetspolicy" + suffix;
    const [policy] = await Promise.all([
      page.waitForEvent("popup"),
      form.locator('a[href="' + path + '"]').tap(),
    ]);
    await expect(policy).toHaveURL(path);
    await expect(policy.locator("main #bilder")).toBeVisible();
    await policy.close();
    await expect(page.locator("#message")).toHaveValue(message);
    await expect(form.getByRole("button", {name:"Ta bort bild 1"})).toBeVisible();
  }
  await form.getByRole("button", {name:"Ta bort bild 1"}).tap();
  let attempts = 0;
  await page.route("**/api/contact", route => {
    attempts++;
    return attempts === 1 ? route.fulfill({status:503}) :
      route.fulfill({json:{id:"mobile-test", confirmationSent:true}});
  });
  await submit.tap();
  await expect(form.getByRole("alert")).toBeVisible();
  const mail = await form.getByRole("link", {name:"Mejla förfrågan"}).getAttribute("href");
  expect(decodeURIComponent(mail!)).toContain(message);
  await expect(page.locator("#message")).toHaveValue(message);
  await page.getByRole("button", {name:"Öppna meny"}).tap();
  await page.getByRole("dialog").getByRole("link", {name:"Projekt"}).tap();
  await expect(page).toHaveURL("/projekt");
  await page.getByRole("link", {name:"Offert"}).first().tap();
  await expect(page.locator("#message")).toHaveValue(message);
  await expect(form.getByRole("radio", {name:"BRF"})).toBeChecked();
  await submit.tap();
  await expect(page.locator("#receipt-title")).toBeVisible();
  await expect(page.locator("#receipt-message")).toHaveText(message);
  await page.getByRole("button", {name:"Ny förfrågan"}).tap();
  await expect(page.locator("#message")).toHaveValue("");
});

test("a started quote keeps the visitor's own choices, not those of links they only looked at", async ({page}) => {
  const form = page.locator("form#offert");
  const chosen = () => form.getByRole("checkbox", {checked:true});
  await page.goto("/tjanster?kund=brf", {waitUntil:"networkidle"});
  await page.getByRole("link", {name:"Offert för er BRF"}).tap();
  await expect(form.getByRole("radio", {name:"BRF"})).toBeChecked();
  await page.goBack();
  await page.locator('a[href="/tjanster/koksrenovering?kund=brf"]').first().tap();
  await page.locator('main a[href="/kontakt?tjanst=koksrenovering&kund=brf"]').first().tap();
  await expect(form.getByRole("checkbox", {name:"Kök"})).toBeChecked();
  await page.goBack();
  await expect(page).toHaveURL("/tjanster/koksrenovering?kund=brf");
  await page.goBack();
  await page.getByRole("navigation", {name:"Välj kundtyp"}).getByText("Privatperson").tap();
  await page.getByRole("link", {name:"Begär kostnadsfri offert"}).first().tap();
  await expect(form.getByRole("radio", {name:"Privatperson"})).toBeChecked();
  await expect(chosen()).toHaveCount(0);

  await page.goto("/tjanster/koksrenovering?kund=brf", {waitUntil:"networkidle"});
  await page.locator('main a[href="/kontakt?tjanst=koksrenovering&kund=brf"]').first().tap();
  await form.getByText("Kök", {exact:true}).tap();
  await form.getByText("Golv", {exact:true}).tap();
  await form.getByText("Företag", {exact:true}).tap();
  await page.getByRole("link", {name:"EA Bygg & Detalj startsida"}).tap();
  await expect(page).toHaveURL("/");
  await page.goBack();
  await expect(form.getByRole("radio", {name:"Företag"})).toBeChecked();
  await expect(chosen()).toHaveCount(1);
  await expect(form.getByRole("checkbox", {name:"Golv"})).toBeChecked();
});

test("leaving while a quote is sent still ends with a receipt", async ({page}) => {
  let answer = () => {};
  let status = 503;
  await page.route("**/api/contact", async route => {
    await new Promise<void>(resolve => { answer = resolve; });
    await route.fulfill(status === 200 ? {json:{id:"mobile-test", confirmationSent:true}} : {status});
  });
  const send = async () => {
    await page.getByRole("button", {name:"Skicka förfrågan"}).tap();
    await page.getByRole("link", {name:"EA Bygg & Detalj startsida"}).tap();
    await expect(page).toHaveURL("/");
  };
  await page.goto("/kontakt", {waitUntil:"networkidle"});
  await page.locator("#message").fill("Vi vill byta golv i hallen i Nacka.");
  await page.locator("#name").fill("Test Testsson");
  await page.locator("#email").fill("test@example.com");
  await send();
  await page.goBack();
  await expect(page.getByRole("button", {name:"Skickar"})).toBeDisabled();
  answer();
  await expect(page.locator("form#offert").getByRole("alert")).toBeFocused();
  await expect(page.locator("#message")).toHaveValue("Vi vill byta golv i hallen i Nacka.");
  await expect(page.locator("#name")).toHaveValue("Test Testsson");
  status = 200;
  await send();
  const answered = page.waitForResponse("**/api/contact");
  answer();
  await answered;
  await page.goBack();
  await expect(page.locator("#receipt-title")).toBeVisible();
  await page.waitForTimeout(700);
  expect(await page.evaluate(() => scrollY)).toBe(0);
  await page.getByRole("button", {name:"Ny förfrågan"}).tap();
  await expect(page.locator("#message")).toHaveValue("");
});

async function holdScripts(page: Page) {
  let release = () => {};
  const ready = new Promise<void>(resolve => { release = resolve; });
  await page.route("**/_next/static/**/*.js", async route => { await ready; await route.continue(); });
  return release;
}

test("photos and repeated taps before the page is ready give one complete quote", async ({page}) => {
  const release = await holdScripts(page);
  const sent: string[] = [];
  await page.route("**/api/contact", async route => {
    sent.push(route.request().postDataBuffer()?.toString("latin1") ?? "");
    await new Promise(resolve => setTimeout(resolve, 500));
    return route.fulfill({json:{id:"early-photo", confirmationSent:true}});
  });
  const submit = page.getByRole("button", {name:"Skicka förfrågan"});
  const fill = async () => {
    await page.goto("/kontakt", {waitUntil:"commit"});
    await page.locator("#message").fill("Vi vill bygga en altan i Tyresö.");
    await page.locator("#name").fill("Test Testsson");
    await page.locator("#email").fill("test@example.com");
  };
  await fill();
  await page.locator("form#offert").getByText("Företag", {exact:true}).tap();
  await page.locator('input[type="file"]').setInputFiles("public/images/projects/altan-arbete/04.jpg");
  await submit.tap();
  release();
  await expect(page.getByRole("button", {name:"Ta bort bild 1"})).toBeVisible();
  expect(sent).toHaveLength(0);
  await submit.tap();
  await expect(page.locator("#receipt-title")).toBeVisible();
  expect(sent).toHaveLength(1);
  expect(sent[0]).toContain('filename="bild-1.jpg"');
  expect(Buffer.from(sent[0], "latin1").toString()).toContain("Förfrågan från Företag");

  await page.unroute("**/_next/static/**/*.js");
  const releaseAgain = await holdScripts(page);
  await fill();
  for (let i = 0; i < 3; i++) await submit.tap();
  releaseAgain();
  await expect(page.locator("#receipt-title")).toBeVisible();
  expect(sent).toHaveLength(2);
});

test.describe("first visit", () => {
  test.use({serviceWorkers:"allow"});
  test("offline support does not reload the page while a quote is written", async ({page}) => {
    let loads = 0;
    page.on("load", () => loads++);
    await page.goto("/kontakt", {waitUntil:"commit"});
    await page.locator("#message").fill("Vi vill byta golv i Nacka.");
    await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller).catch(() => false), {timeout:20_000}).toBe(true);
    await page.waitForTimeout(1500);
    expect(loads).toBe(1);
    await expect(page.locator("#message")).toHaveValue("Vi vill byta golv i Nacka.");
  });
});

test("quote filled in and sent before the page is ready is kept", async ({page}) => {
  const release = await holdScripts(page);
  let sent = "";
  await page.route("**/api/contact", route => {
    sent = route.request().postDataBuffer()?.toString() ?? "";
    return route.fulfill({json:{id:"early-test", confirmationSent:true}});
  });
  await page.goto("/kontakt?tjanst=badrumsrenovering&kund=brf", {waitUntil:"commit"});
  const form = page.locator("form#offert");
  const message = "Vi vill renovera badrummen i föreningen.";
  await form.getByText("Golv", {exact:true}).tap();
  await page.locator("#message").fill(message);
  await page.locator("#name").fill("Test Testsson");
  await page.locator("#email").fill("fel adress");
  await form.getByRole("button", {name:"Skicka förfrågan"}).tap();
  release();
  await expect(page.locator("#email")).toBeFocused();
  await expect(page.locator("#email-error")).toBeVisible();
  expect(sent).toBe("");
  await expect(page).toHaveURL("/kontakt?tjanst=badrumsrenovering&kund=brf");
  await expect(page.locator("#message")).toHaveValue(message);
  await expect(form.getByRole("radio", {name:"BRF"})).toBeChecked();
  await expect(form.getByRole("checkbox", {name:"Golv"})).toBeChecked();
  await expect(form.getByRole("checkbox", {name:"Badrum"})).toBeChecked();
  await page.getByRole("button", {name:"Läs omdömen"}).tap();
  await page.getByRole("dialog").getByRole("button", {name:"Stäng omdömen"}).tap();
  await expect(page.locator("#message")).toHaveValue(message);
  await page.locator("#email").fill("test@example.com");
  await form.getByRole("button", {name:"Skicka förfrågan"}).tap();
  await expect(page.locator("#receipt-message")).toHaveText(message);
  expect(sent).toContain("Projekt: Badrum, Golv");
});

test("project image opens, navigates and returns to selected slide", async ({page}) => {
  await page.goto("/projekt/nytt-golv", {waitUntil:"networkidle"});
  const open = page.getByRole("button", {name:"Visa större bild"});
  await expect(open).toBeInViewport({ratio:0.9});
  await open.tap();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("button", {name:"Nästa bild"}).tap();
  await expect(dialog.getByText(/^2 \/ /)).toBeVisible();
  // The photo follows the finger before it is let go.
  const photo = dialog.locator('div:not([aria-hidden="true"]) > img:not([alt=""])');
  const left = async () => (await photo.boundingBox())!.x;
  await expect.poll(left).toBeCloseTo(0, 0);
  const touch = (type:string, x:number) => photo.evaluate((el, [type, x]) => {
    const touches = type === "touchend" ? [] : [{clientX:x, clientY:300}];
    el.dispatchEvent(Object.assign(new Event(type, {bubbles:true, cancelable:true}), {touches}));
  }, [type, x] as const);
  await touch("touchstart", 260);
  for (let x = 250; x >= 40; x -= 10) await touch("touchmove", x);
  await expect.poll(left).toBeLessThan(-80);
  await touch("touchend", 40);
  await expect(dialog.getByText(/^3 \/ /)).toBeVisible();
  await dialog.getByRole("button", {name:"Stäng bildvisaren"}).tap();
  await expect(page.locator("main").getByText(/^3 \/ /)).toBeVisible();
});

test("short landscape drawer stays navigable and closes on desktop", async ({page}) => {
  await page.setViewportSize({width:568,height:320});
  await page.goto("/kontakt", {waitUntil:"networkidle"});
  await page.getByRole("button", {name:"Öppna meny"}).tap();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("link",{name:"Begär kostnadsfri offert"})).toBeInViewport();
  await dialog.getByRole("link",{name:"Kontakt", exact:true}).scrollIntoViewIfNeeded();
  await expect(dialog.getByRole("link",{name:"Kontakt", exact:true})).toBeInViewport();
  await page.setViewportSize({width:1100,height:768});
  await expect(dialog).toBeHidden();
});


test("project filter, area search and FAQ work at 320px", async ({page}) => {
  await page.setViewportSize({width:320,height:568});
  await page.goto("/projekt",{waitUntil:"networkidle"});
  await page.getByRole("button",{name:"Golv"}).tap();
  await expect(page.locator("main a[href='/projekt/nytt-golv']")).toBeVisible();
  await expect(page.locator("main a[href='/projekt/altan-arbete']")).toHaveCount(0);
  await page.goto("/omraden",{waitUntil:"networkidle"});
  const search = page.getByLabel("Sök på ort eller kommun");
  await search.fill("lidingo");
  await expect(page.locator("main li a[href='/omraden/lidingo']")).toBeVisible();
  await page.getByRole("button",{name:"Rensa sökning"}).tap();
  await search.fill("gustavsberg");
  await expect(page.locator("main li a[href='/omraden/varmdo']")).toBeVisible();
  await search.fill("nacka");
  await page.locator("main li a[href='/omraden/nacka']").tap();
  const question = page.locator("main details").first();
  await question.locator("summary").tap();
  await expect(question.locator("p")).toBeInViewport();
});

test("customer reviews are readable on a short screen", async ({page},info) => {
  await page.setViewportSize({width:320,height:568});
  await page.goto("/",{waitUntil:"networkidle"});
  await expect(page.locator("main a[href='/omraden']")).toBeVisible();
  await page.getByRole("button",{name:"Nästa omdöme"}).tap();
  await page.getByRole("button",{name:"Läs omdömen"}).tap();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeInViewport({ratio:0.99});
  const last = dialog.locator("figure").last();
  await last.scrollIntoViewIfNeeded();
  await expect(last).toBeInViewport();
  await dialog.getByRole("button",{name:"Stäng omdömen"}).tap();
  if (process.env.MOBILE_PREVIEW) {
    await expect(dialog).toBeHidden();
    for (const [file, selector] of Object.entries({
      reviews:"#omdomen", process:"#process-title", areas:"main a[href='/omraden']", footer:"footer", offerLinks:"main a[href*=badrumsrenovering]",
    })) {
      await page.locator(selector).evaluate(el => el.scrollIntoView({block:"center",behavior:"instant"}));
      await page.screenshot({path:info.outputPath(file+".jpg"),quality:84,animations:"disabled"});
    }
  }
});
