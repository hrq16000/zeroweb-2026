import { createServerFn } from "@tanstack/react-start";

// The fixed destination is the café's public orders channel.
// This loader takes no data, and the text is assembled only in the browser.
export const getOldSchoolOrderContact = createServerFn({ method: "GET" })
  .handler(() => "https://wa.me/5541998560265");
