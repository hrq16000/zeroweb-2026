import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { getOperationalContact } from "@/lib/contact.server";
import { projeto, publication } from "./project.server";
import { AlarmamDocument } from "./AlarmamDocument";
import css from "./page.css?raw";
import events from "./events.js?raw";

export function alarmamResponse(config = projeto.publicacao) {
  const { oficial } = publication(config);
  const host = getOperationalContact().whatsappNumber;
  const html = renderToStaticMarkup(createElement(AlarmamDocument, { config, host, css, events }));
  return new Response("<!doctype html>" + html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": oficial ? "index, follow" : "noindex, nofollow",
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer",
    },
  });
}
