type i18nTranslations = Record<string, string | Record<string, string>>;

const mainSiteUrl = "https://developer.overheid.nl";

export default {
  title: "API-register",
  meta: {
    description:
      "Welkom bij het API-Register. Hier vind je informatie over de API's die beschikbaar zijn voor gebruik binnen de overheid.",
    ogImages: {
      "/": {
        url: "/don-api-register-social-card.png",
        alt: "API-register: Hier vind je informatie over de API's die beschikbaar zijn voor gebruik binnen de overheid.",
      },
      "/apis/[id]": {
        url: "/don-api-register-detail-social-card.png",
        alt: "Details van deze API: OpenAPI Specificatie, Servers en authenticatie. API Design Rules score. Blijf op de hoogte over deze API.",
      },
    },
  },
  mainSite: {
    name: "developer.overheid.nl",
    url: mainSiteUrl,
  },
  urlHomepage: [
    "/",
    "/apis/pagina/[...page]",
  ],
  items: {
    type: "apis",
  },
  i18n: {
    nl: {
      components: {
        items_one: "API",
        items_other: "API’s",
        "back-to-homepage": "Terug naar het API-registeroverzicht",
      },
    },
  } as Record<string, i18nTranslations>,
  topNavigation: {
    items: [
      {
        id: "home",
        label: "Home",
        href: mainSiteUrl,
      },
      {
        id: "kennisbank",
        label: "Kennisbank",
        href: `${mainSiteUrl}/kennisbank`,
      },
      {
        id: "apis",
        label: "API's",
        href: "/apis",
        current: true,
      },
      {
        id: "oss",
        label: "Repositories",
        href: "https://oss.developer.overheid.nl",
      },
      {
        id: "schemas",
        label: "Schema's",
        href: "https://schemas.developer.overheid.nl",
      },
      {
        id: "skills",
        label: "AI-skills",
        href: "https://skills.developer.overheid.nl",
      },
      {
        id: "blog",
        label: "Blog",
        href: `${mainSiteUrl}/blog`,
      },
      {
        id: "initiatieven",
        label: "Initiatieven",
        href: `${mainSiteUrl}/initiatieven`,
      },
    ],
    endItems: [
      {
        id: "opendata",
        label: "Open Data",
        href: "https://data.overheid.nl",
        icon: "_external",
        target: "_blank",
      },
      {
        id: "geodata",
        label: "Geodata",
        href: "https://www.pdok.nl",
        icon: "_external",
        target: "_blank",
      },
      {
        id: "github",
        label: "GitHub",
        href: "https://github.com/developer-overheid-nl",
        icon: "_external",
        target: "_blank",
      },
    ],
  },
  footer: {
    columns: [
      {
        title: "Mede mogelijk gemaakt door",
        text: `
![BZK](/sponsors/bzk.svg)  
![VNG](/sponsors/vng.svg)  
![FS](/sponsors/forumstandaardisatie.svg)  
`,
      },
      {
        title: "Registers",
        items: [
          {
            id: "add-apis",
            label: "API's toevoegen",
            href: "/apis/toevoegen",
          },
          {
            id: "add-repositories",
            label: "Repositories toevoegen",
            href: "https://oss.developer.overheid.nl/repositories/toevoegen",
          },
          {
            id: "statistics",
            label: "API-statistieken",
            href: "https://apis.developer.overheid.nl/api-statistieken",
          },
          {
            id: "api-archive",
            label: "Sitearchief API-register",
            href: "https://minbzk.sitearchief.nl/?subsite=devoverheidapis",
            icon: "_external",
            target: "_blank",
          },
          {
            id: "oss-archive",
            label: "Sitearchief OSS-register",
            href: "https://minbzk.sitearchief.nl/?subsite=ossdevoverheid",
            icon: "_external",
            target: "_blank",
          },
        ],
      },
      {
        title: "Community",
        items: [
          {
            id: "slack",
            label: "Slack",
            href: "https://codefornl.slack.com/archives/CFV4B3XE2",
            icon: "_external",
            target: "_blank",
          },
          {
            id: "github",
            label: "Github",
            href: "https://github.com/developer-overheid-nl",
            icon: "_external",
            target: "_blank",
          },
          {
            id: "mastodon",
            label: "Mastodon",
            href: "https://social.overheid.nl/@developer",
            icon: "_external",
            target: "_blank",
          },
          {
            id: "linkedin",
            label: "LinkedIn",
            href: "https://nl.linkedin.com/company/developer-overheid-nl",
            icon: "_external",
            target: "_blank",
          },
        ],
      },
      {
        title: "Overig",
        items: [
          {
            id: "bijdragen",
            label: "Bijdragen",
            href: "https://developer.overheid.nl/contributing",
          },
          {
            id: "implos",
            label: "Implementatie ondersteuning",
            href: "https://developer.overheid.nl/implementatie-ondersteuning",
          },
          {
            id: "evenementen",
            label: "Evenementen",
            href: "https://developer.overheid.nl/evenementen",
          },
          {
            id: "contact",
            label: "Contact",
            href: "https://developer.overheid.nl/contact",
          },
          {
            id: "team",
            label: "Het team",
            href: "https://developer.overheid.nl/team",
          },
          {
            id: "privacy",
            label: "Privacyverklaring",
            href: "https://developer.overheid.nl/privacy",
          },
          {
            id: "toegankelijkheid",
            label: "Toegankelijkheid",
            href: "https://developer.overheid.nl/toegankelijkheid",
          },
          {
            id: "archive",
            label: "Sitearchief",
            href: "https://minbzk.sitearchief.nl/?subsite=developeroverheid",
            icon: "_external",
            target: "_blank",
          },
        ],
      },
    ],
  },
};
