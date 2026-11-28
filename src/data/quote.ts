/**
 * Where quote requests are delivered.
 *
 * Change this one address to retarget the form. It is the delivery target
 * only. The public address is business.email. Do not print this inbox in
 * page text or JSON-LD. After FormSubmit activates the inbox, you can
 * replace it with FormSubmit's random alias so the form action no longer
 * shows the real address.
 *
 * The form posts to https://formsubmit.co/<this value>.
 * Leave it empty only if you set quoteFormAction to a Formspree, Basin,
 * or Web3Forms URL instead.
 */
export const quoteRecipientEmail = "thismonkeybuilds@gmail.com";

/**
 * Optional full endpoint for another provider. Leave "" to use FormSubmit
 * with quoteRecipientEmail.
 *
 * - Formspree:  https://formspree.io/f/xxxxxxxx
 * - Basin:      https://usebasin.com/f/xxxxxxxx
 * - Web3Forms:  https://api.web3forms.com/submit?access_key=YOUR_ACCESS_KEY
 */
export const quoteFormActionOverride = "";

export const quoteFormAction = quoteFormActionOverride.trim()
  ? quoteFormActionOverride.trim()
  : quoteRecipientEmail.trim()
    ? `https://formsubmit.co/${quoteRecipientEmail.trim()}`
    : "";
