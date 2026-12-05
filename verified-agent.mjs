// Keep public verification tied to an approved review and current SiteLink access.
// / note: Public color is presentation only; this allowlist cannot make an unverified or expired profile display a badge.
const VERIFIED_BADGE_PALETTE = Object.freeze({
  // / note: "blue" maps to light blue (#0EA5E9) as the default; "royal_blue" preserves #1565C0 as a selectable choice.
  blue: "#0EA5E9",
  royal_blue: "#1565C0",
  green: "#2E7D32",
  red: "#D32F2F",
  yellow: "#F9A825",
  pink: "#D81B60",
  purple: "#8E24AA",
});

export function publicVerifiedBadgeColor(profile) {
  const requested = profile?.verifiedBadgeColor;
  // / Align legacy profile normalization with native/Panel while retaining a strict palette allowlist.
  const normalized = typeof requested === "string" ? requested.trim().toLowerCase() : "";
  const colorName = Object.prototype.hasOwnProperty.call(VERIFIED_BADGE_PALETTE, normalized)
    ? normalized
    : "blue";
  return VERIFIED_BADGE_PALETTE[colorName];
}

function timestampMillis(value) {
  if (!value) return 0;
  if (typeof value.toMillis === "function") return value.toMillis();
  if (typeof value.toDate === "function") return value.toDate().getTime();
  if (value instanceof Date) return value.getTime();
  if (typeof value === "number") return value;
  return 0;
}

export function parseSiteLinkPricing(config = {}) {
  const offerPrice = Math.floor(Number(config.maxOfferPrice));
  const pending = Math.floor(Number(config.maxPending));
  const charges = Number(config.b2cCharges);
  const number = String(config.number || "").trim();
  const validPlan = (plan) => {
    const price = Number(plan?.price);
    const limit = Math.floor(Number(plan?.limit));
    return Number.isFinite(price) && price >= 0 && limit >= 1 && limit <= 120 &&
      (price === 0 || plan.airtime === true || plan.mpesa === true) &&
      (price === 0 || plan.airtime !== true || number.length > 0);
  };
  return {
    configured: offerPrice >= 10 && offerPrice <= 10_000 && pending >= 1 && pending <= 500 &&
      Number.isFinite(charges) && charges >= 0 && validPlan(config.server) && validPlan(config.sms),
    server: config.server,
    sms: config.sms,
  };
}

export function hasPublishedVerificationReview(profile) {
  // Older mirrors published the server-owned deadline as their sole review proof.
  return profile?.verificationReviewApproved === true ||
    (profile?.verificationReviewApproved === undefined && timestampMillis(profile?.verificationExpiresAt) > 0);
}

// Free access uses the selected mode. Paid access keeps its dated entitlement.
export function isPubliclyVerifiedAgent(profile, now = Date.now(), pricing) {
  if (!profile || profile.isVerified !== true) return false;
  const mode = String(profile.siteLinkMode || "").trim().toUpperCase();
  const plan = mode === "SERVER" ? pricing?.server : pricing?.sms;
  if (hasPublishedVerificationReview(profile) && pricing?.configured === true && plan?.price === 0) {
    return true;
  }
  const verificationUntil = timestampMillis(profile.verificationExpiresAt);
  const hasLiveSubscription = [
    profile.siteLinkSmsSubscriptionUntil,
    profile.siteLinkServerSubscriptionUntil,
    profile.webOrderSubscriptionUntil,
  ].some((expiry) => timestampMillis(expiry) > now);
  return verificationUntil > now && hasLiveSubscription;
}

// Recheck at the next expiry so an already-open public page drops a stale badge automatically.
const badgeTimers = new WeakMap();
export function showCurrentVerificationBadge(profile, badge, note, pricing) {
  clearTimeout(badgeTimers.get(badge));
  const update = () => {
    const now = Date.now();
    const verified = isPubliclyVerifiedAgent(profile, now, pricing);
    const badgeColor = publicVerifiedBadgeColor(profile);
    // / note: Both the icon and its text label take the same safe, canonical color only after the normal expiry checks pass.
    if (verified) {
      badge.style.color = badgeColor;
      note.style.color = badgeColor;
    }
    badge.style.display = verified ? "inline-block" : "none";
    note.style.display = verified ? "inline" : "none";

    const expiries = [
      profile?.verificationExpiresAt,
      profile?.siteLinkSmsSubscriptionUntil,
      profile?.siteLinkServerSubscriptionUntil,
      profile?.webOrderSubscriptionUntil,
    ].map(timestampMillis).filter((expiry) => expiry > now);
    if (expiries.length) {
      const delay = Math.min(Math.min(...expiries) - now + 1, 2_147_000_000);
      badgeTimers.set(badge, setTimeout(update, delay));
    }
  };
  update();
}
