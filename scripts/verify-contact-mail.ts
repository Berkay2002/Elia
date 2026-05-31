import assert from "node:assert/strict";
import { buildContactEmailPayload, validateContactRequest } from "@/lib/contact-mail";

const validRequest = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  phone: "070 123 45 67",
  message: "I want help renovating a kitchen.",
};

const validated = validateContactRequest(validRequest);
assert.equal(validated.ok, true);

if (validated.ok) {
  const email = buildContactEmailPayload(validated.value, {
    from: "EA Bygg & Detalj <info@eabyggdetalj.se>",
    to: "info@eabyggdetalj.se",
  });

  assert.equal(email.from, "EA Bygg & Detalj <info@eabyggdetalj.se>");
  assert.deepEqual(email.to, ["info@eabyggdetalj.se"]);
  assert.equal(email.replyTo, "ada@example.com");
  assert.match(email.subject, /Ada Lovelace/);
  assert.match(email.subject, /offertförfrågan/);
  assert.equal(email.template.id, "ea-bygg-contact-request");
  assert.equal(email.template.variables.CUSTOMER_NAME, "Ada Lovelace");
  assert.equal(email.template.variables.CUSTOMER_EMAIL, "ada@example.com");
  assert.equal(email.template.variables.CUSTOMER_PHONE, "070 123 45 67");
  assert.equal(email.template.variables.PROJECT_MESSAGE, "I want help renovating a kitchen.");
  assert.equal("html" in email, false);
  assert.equal("text" in email, false);
  assert.deepEqual(email.tags, [{ name: "source", value: "contact_form" }]);
}

assert.equal(validateContactRequest({ ...validRequest, email: "not-an-email" }).ok, false);
assert.equal(validateContactRequest({ ...validRequest, website: "spam.example" }).ok, false);
assert.equal(validateContactRequest({ ...validRequest, message: "short" }).ok, false);

console.log("contact mail verification passed");
