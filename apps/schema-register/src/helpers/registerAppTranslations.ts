import i18n from "@developer-overheid-nl/don-register-components/i18n";
import appConfig from "../../app.config";

// The app-specific translations (e.g. `components.items`) are only registered on
// the server by the page; importing this module registers them in client islands too,
// so hydration renders the same text.
i18n.addResourceBundle(
  i18n.language,
  "translation",
  appConfig.i18n?.[i18n.language] ?? {},
  true,
  true,
);
