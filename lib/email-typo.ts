const providers = [
  "gmail.com", "hotmail.com", "hotmail.se", "outlook.com", "icloud.com",
  "yahoo.com", "yahoo.se", "telia.com", "comhem.se", "bredband.net",
];
// Real providers that are one letter away from another one.
const others = ["mail.com", "ymail.com", "email.com", "me.com"];

// One letter missing, added, swapped for another or in the wrong order.
function isOneSlipAway(typed: string, wanted: string) {
  let start = 0;
  while (typed[start] && typed[start] === wanted[start]) start++;
  const a = typed.slice(start), b = wanted.slice(start);
  return a.slice(1) === b || a === b.slice(1) || a.slice(1) === b.slice(1)
    || (a[0] === b[1] && a[1] === b[0] && a.slice(2) === b.slice(2));
}

/** The address with a common mail provider spelled right, or nothing if it already looks right. */
export function correctedEmail(email: string) {
  const [, name, typed] = email.trim().match(/^(.+)@(.+)$/) ?? [];
  const domain = typed?.toLowerCase();
  if (!domain || providers.includes(domain) || others.includes(domain)) return;
  const wanted = providers.find((provider) => isOneSlipAway(domain, provider));
  // hotmail.de and yahoo.es exist, gmail.co and gmail.cm are slips.
  const sameName = wanted?.split(".")[0] === domain.split(".")[0];
  if (!wanted || (sameName && /\.(?!co$|cm$|om$)[a-z]{2}$/.test(domain))) return;
  return `${name}@${wanted}`;
}
