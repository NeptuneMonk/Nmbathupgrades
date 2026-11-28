export type QuoteProvider = "formsubmit" | "formspree" | "web3forms" | "basin" | "other";

export type QuoteHoneypot = {
  name: string;
  kind: "text" | "checkbox";
};

export type HiddenField = { name: string; value: string };

export type ResolvedQuoteForm = {
  configured: boolean;
  action: string;
  provider: QuoteProvider | null;
  honeypot: QuoteHoneypot;
  hiddenFields: HiddenField[];
};

const SUBJECT = "New bathroom quote request from nmbathupgrades.com";

function hostname(url: URL): string {
  return url.hostname.toLowerCase().replace(/^www\./, "");
}

export function resolveQuoteForm(raw: string, thanksUrl: string): ResolvedQuoteForm {
  const value = raw.trim();
  const emptyHoneypot: QuoteHoneypot = { name: "_gotcha", kind: "text" };
  if (!value) {
    return {
      configured: false,
      action: "",
      provider: null,
      honeypot: emptyHoneypot,
      hiddenFields: [],
    };
  }

  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error("quoteFormAction must be an absolute https URL.");
  }
  if (url.protocol !== "https:") {
    throw new Error("quoteFormAction must use https.");
  }

  const host = hostname(url);
  if (host === "formsubmit.co") {
    return {
      configured: true,
      action: `${url.origin}${url.pathname}`,
      provider: "formsubmit",
      honeypot: { name: "_honey", kind: "text" },
      hiddenFields: [
        { name: "_subject", value: "New quote request - nmbathupgrades.com" },
        { name: "_template", value: "table" },
        { name: "_captcha", value: "false" },
        { name: "_next", value: thanksUrl },
      ],
    };
  }

  if (host === "formspree.io") {
    return {
      configured: true,
      action: url.toString(),
      provider: "formspree",
      honeypot: { name: "_gotcha", kind: "text" },
      hiddenFields: [
        { name: "_subject", value: SUBJECT },
        { name: "_next", value: thanksUrl },
      ],
    };
  }

  if (host === "api.web3forms.com" || host === "web3forms.com") {
    const accessKey = url.searchParams.get("access_key")?.trim() ?? "";
    if (!accessKey) {
      throw new Error("Web3Forms quoteFormAction must include ?access_key=YOUR_KEY.");
    }
    return {
      configured: true,
      action: "https://api.web3forms.com/submit",
      provider: "web3forms",
      honeypot: { name: "botcheck", kind: "checkbox" },
      hiddenFields: [
        { name: "access_key", value: accessKey },
        { name: "subject", value: SUBJECT },
        { name: "redirect", value: thanksUrl },
        { name: "from_name", value: "NM Bath Upgrades website" },
      ],
    };
  }

  if (host === "usebasin.com") {
    return {
      configured: true,
      action: `${url.origin}${url.pathname}`,
      provider: "basin",
      honeypot: { name: "_gotcha", kind: "text" },
      hiddenFields: [],
    };
  }

  return {
    configured: true,
    action: url.toString(),
    provider: "other",
    honeypot: { name: "_gotcha", kind: "text" },
    hiddenFields: [],
  };
}
