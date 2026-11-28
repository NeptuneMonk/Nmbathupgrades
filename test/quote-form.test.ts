import assert from "node:assert/strict";
import test from "node:test";
import { areas } from "../src/data/areas.ts";
import { services } from "../src/data/services.ts";
import { business } from "../src/data/business.ts";
import { reviews } from "../src/data/reviews.ts";
import { quoteFormAction, quoteRecipientEmail } from "../src/data/quote.ts";
import { resolveQuoteForm } from "../src/lib/quote-form.ts";

const thanks = "https://nmbathupgrades.com/quote-received/";

test("quote requests go to the configured inbox through FormSubmit", () => {
  assert.equal(quoteRecipientEmail, "thismonkeybuilds@gmail.com");
  assert.equal(quoteFormAction, `https://formsubmit.co/${quoteRecipientEmail}`);
  const quote = resolveQuoteForm(quoteFormAction, thanks);
  assert.equal(quote.configured, true);
  assert.equal(quote.provider, "formsubmit");
  assert.equal(quote.honeypot.name, "_honey");
  assert.equal(quote.honeypot.kind, "text");
  const fields = Object.fromEntries(quote.hiddenFields.map((field) => [field.name, field.value]));
  assert.equal(fields._subject, "New quote request - nmbathupgrades.com");
  assert.equal(fields._template, "table");
  assert.equal(fields._captcha, "false");
  assert.equal(fields._next, thanks);
});

test("the public email is info@nmbathupgrades.com, not the form inbox", () => {
  assert.equal(business.email, "info@nmbathupgrades.com");
  assert.notEqual(business.email, quoteRecipientEmail);
  assert.doesNotMatch(JSON.stringify(business), /thismonkeybuilds@gmail\.com/);
});

test("empty endpoint keeps the form offline", () => {
  const quote = resolveQuoteForm("  ", thanks);
  assert.equal(quote.configured, false);
  assert.equal(quote.action, "");
});

test("Formspree sets the honeypot and thank-you redirect", () => {
  const quote = resolveQuoteForm("https://formspree.io/f/abcdwxyz", thanks);
  assert.equal(quote.provider, "formspree");
  assert.equal(quote.honeypot.name, "_gotcha");
  assert.equal(quote.honeypot.kind, "text");
  assert.ok(quote.hiddenFields.some((field) => field.name === "_next" && field.value === thanks));
  assert.ok(quote.hiddenFields.some((field) => field.name === "_subject"));
});

test("Web3Forms reads the access key from the one URL", () => {
  const quote = resolveQuoteForm(
    "https://api.web3forms.com/submit?access_key=test-key-123",
    thanks,
  );
  assert.equal(quote.provider, "web3forms");
  assert.equal(quote.action, "https://api.web3forms.com/submit");
  assert.equal(quote.honeypot.name, "botcheck");
  assert.equal(quote.honeypot.kind, "checkbox");
  assert.ok(quote.hiddenFields.some((field) => field.name === "access_key" && field.value === "test-key-123"));
  assert.ok(quote.hiddenFields.some((field) => field.name === "redirect" && field.value === thanks));
});

test("Basin posts to the form URL with the shared honeypot", () => {
  const quote = resolveQuoteForm("https://usebasin.com/f/example123", thanks);
  assert.equal(quote.provider, "basin");
  assert.equal(quote.action, "https://usebasin.com/f/example123");
  assert.equal(quote.honeypot.name, "_gotcha");
});

test("http and junk URLs fail the build", () => {
  assert.throws(() => resolveQuoteForm("http://formspree.io/f/abcdwxyz", thanks), /https/);
  assert.throws(() => resolveQuoteForm("not a url", thanks));
  assert.throws(() => resolveQuoteForm("https://api.web3forms.com/submit", thanks), /access_key/);
});

test("area pages are distinct and linked", () => {
  const slugs = new Set(areas.map((area) => area.slug));
  const openings = areas.map((area) => area.paragraphs[0]);
  assert.equal(new Set(openings).size, openings.length);
  for (const area of areas) {
    const body = [...area.paragraphs, ...area.angle].join(" ");
    assert.ok(body.length > 700, `${area.slug} is too short`);
    for (const near of area.nearby) {
      assert.ok(slugs.has(near), `${area.slug} nearby ${near}`);
      assert.notEqual(near, area.slug);
    }
  }
});

test("services point at real related pages", () => {
  const slugs = new Set(services.map((service) => service.slug));
  const descriptions = services.map((service) => service.description);
  assert.equal(new Set(descriptions).size, descriptions.length);
  for (const service of services) {
    assert.ok(service.sections.length >= 3, service.slug);
    assert.ok(service.faqs.length >= 3, service.slug);
    for (const related of service.related) assert.ok(slugs.has(related));
  }
});

test("the published review is Cindy and Terry, with no street address", () => {
  assert.equal(reviews.length, 1);
  assert.equal(reviews[0].name, "Cindy and Terry");
  assert.equal(reviews[0].source, "via Facebook");
  assert.equal(reviews[0].sourceUrl, "https://www.facebook.com/NMConstructionIlc");
  assert.match(reviews[0].quote, /great job you did in our bathroom/);
  assert.doesNotMatch(JSON.stringify(business), /57401|409|Dakota St|streetAddress/);
  const areaText = JSON.stringify(areas);
  assert.doesNotMatch(areaText, /57401|409 S Dakota|streetAddress/);
});
