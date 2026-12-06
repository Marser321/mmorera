import assert from "node:assert/strict";
import test from "node:test";
import { consultationContact, projectWhatsApp } from "./consultation";
import { SITE_IDENTITY } from "./site";

test("ES y EN abren la misma página de citas de Google", () => {
  assert.equal(consultationContact("es").href, SITE_IDENTITY.contact.calendar);
  assert.equal(consultationContact("en").href, consultationContact("es").href);
  assert.equal(new URL(SITE_IDENTITY.contact.calendar).hostname, "calendar.app.google");
  assert.equal(consultationContact("es").label, "Agendar una consulta");
  assert.equal(consultationContact("en").label, "Book a consultation");
});

test("el WhatsApp de la ficha incluye el nombre del proyecto en el idioma elegido", () => {
  const url = new URL(projectWhatsApp("es", "Gimnasio Premium"));
  assert.equal(url.hostname, "wa.me");
  assert.match(url.searchParams.get("text") ?? "", /Gimnasio Premium/);
  assert.match(new URL(projectWhatsApp("en", "Te Cargo")).searchParams.get("text") ?? "", /Hi Mario, I saw Te Cargo/);
});
