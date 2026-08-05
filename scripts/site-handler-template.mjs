import { connect } from "cloudflare:sockets";

const homepage = __HOMEPAGE_JSON__;
const reviewPage = __REVIEW_PAGE_JSON__;
const privacyPage = __PRIVACY_PAGE_JSON__;
const businessInformationPage = __BUSINESS_INFORMATION_PAGE_JSON__;
const websiteTermsPage = __WEBSITE_TERMS_PAGE_JSON__;
const notFoundPage = __NOT_FOUND_PAGE_JSON__;
const robotsText = __ROBOTS_TEXT_JSON__;
const sitemapXml = __SITEMAP_XML_JSON__;
const socialImage = __SOCIAL_IMAGE_JSON__;
const favicon = __FAVICON_JSON__;
const founderImage = __FOUNDER_IMAGE_JSON__;
const founderImageBytes = Uint8Array.from(atob(founderImage), (character) => character.charCodeAt(0));
const bookingUrl = "https://calendar.proton.me/bookings#zO-eoLPnHDcSS9XI_OxA4KyvxiCjCnW7X_6qn4-yiyk=";
const encoder = new TextEncoder();
const recentSubmissions = new Map();
const recentAccessAttempts = new Map();
const accessCookieName = "enquiryops_interview_access";
const accessSessionSeconds = 7 * 24 * 60 * 60;
const interviewBanner = `<aside role="status" style="display:flex;align-items:center;justify-content:center;gap:14px;flex-wrap:wrap;padding:10px 20px;background:#17332e;color:#fff;text-align:center;font:600 13px/1.5 Arial,sans-serif;letter-spacing:.02em"><span>Interview demonstration. Questionnaire answers are validated but are not emailed or stored.</span><form action="/access/logout" method="post" style="margin:0"><button type="submit" style="border:1px solid rgba(255,255,255,.65);border-radius:4px;background:transparent;color:#fff;padding:5px 10px;font:inherit;cursor:pointer">Lock preview</button></form></aside>`;

const securityHeaders = {
  "content-security-policy": "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; form-action 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; upgrade-insecure-requests",
  "cross-origin-opener-policy": "same-origin-allow-popups",
  "cross-origin-resource-policy": "same-origin",
  "permissions-policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  "referrer-policy": "no-referrer",
  "strict-transport-security": "max-age=63072000; includeSubDomains",
  "x-content-type-options": "nosniff",
  "x-dns-prefetch-control": "off",
  "x-frame-options": "DENY"
};

function enabled(value) {
  return String(value || "").toLowerCase() === "true";
}

function interviewMode(env) {
  return enabled(env.INTERVIEW_DEMO_MODE);
}

function accessConfigured(env) {
  return Boolean(env.INTERVIEW_ACCESS_PASSWORD && env.INTERVIEW_SESSION_SECRET);
}

function cookieValue(request, name) {
  const cookies = request.headers.get("cookie") || "";
  for (const part of cookies.split(";")) {
    const separator = part.indexOf("=");
    if (separator === -1) continue;
    if (part.slice(0, separator).trim() === name) return part.slice(separator + 1).trim();
  }
  return "";
}

function bytesToBase64Url(bytes) {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
}

function base64UrlToBytes(value) {
  try {
    const base64 = value.replaceAll("-", "+").replaceAll("_", "/");
    const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=");
    return Uint8Array.from(atob(padded), (character) => character.charCodeAt(0));
  } catch {
    return null;
  }
}

async function passwordMatches(provided, expected) {
  const [providedDigest, expectedDigest] = await Promise.all([
    crypto.subtle.digest("SHA-256", encoder.encode(provided)),
    crypto.subtle.digest("SHA-256", encoder.encode(expected))
  ]);
  const left = new Uint8Array(providedDigest);
  const right = new Uint8Array(expectedDigest);
  let difference = left.length ^ right.length;
  for (let index = 0; index < Math.max(left.length, right.length); index += 1) {
    difference |= (left[index] || 0) ^ (right[index] || 0);
  }
  return difference === 0;
}

async function sessionKey(secret) {
  return crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

async function createAccessToken(secret) {
  const expires = Math.floor(Date.now() / 1000) + accessSessionSeconds;
  const payload = `v1.${expires}`;
  const signature = await crypto.subtle.sign("HMAC", await sessionKey(secret), encoder.encode(payload));
  return `${payload}.${bytesToBase64Url(new Uint8Array(signature))}`;
}

async function hasValidAccess(request, secret) {
  const token = cookieValue(request, accessCookieName);
  const match = /^(v1)\.(\d{10})\.([A-Za-z0-9_-]+)$/.exec(token);
  if (!match || Number(match[2]) <= Math.floor(Date.now() / 1000)) return false;
  const signature = base64UrlToBytes(match[3]);
  if (!signature) return false;
  return crypto.subtle.verify(
    "HMAC",
    await sessionKey(secret),
    signature,
    encoder.encode(`${match[1]}.${match[2]}`)
  );
}

function accessAttemptLimited(request) {
  const key = request.headers.get("CF-Connecting-IP") || "unknown";
  const now = Date.now();
  const windowStart = now - 10 * 60 * 1000;
  const recent = (recentAccessAttempts.get(key) || []).filter((time) => time > windowStart);
  recent.push(now);
  recentAccessAttempts.set(key, recent);
  return recent.length > 10;
}

function accessPage(env, { error = "", status = 401 } = {}) {
  const unavailable = !accessConfigured(env);
  const message = unavailable
    ? "This private preview is temporarily unavailable. Please contact Andrew for access."
    : "This preview is available to invited reviewers. Enter the shared password to continue.";
  const form = unavailable
    ? ""
    : `<form action="/access" method="post" style="margin-top:28px"><label for="password" style="display:block;margin-bottom:8px;font-weight:700">Password</label><input id="password" name="password" type="password" autocomplete="current-password" required autofocus style="box-sizing:border-box;width:100%;min-height:48px;border:1px solid #82908b;border-radius:4px;padding:10px 12px;background:#fff;color:#17332e;font:16px Arial,sans-serif"><button type="submit" style="width:100%;min-height:48px;margin-top:14px;border:0;border-radius:4px;background:#d4a83f;color:#17332e;padding:12px 18px;font:700 16px Arial,sans-serif;cursor:pointer">Open demonstration</button></form>`;
  const html = `<!doctype html><html lang="en-IE"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex, nofollow, noarchive"><title>Private interview demonstration | EnquiryOps</title></head><body style="margin:0;background:#f4f2ec;color:#17332e;font:16px/1.6 Arial,sans-serif"><main style="box-sizing:border-box;width:min(520px,calc(100% - 32px));margin:10vh auto;padding:clamp(28px,6vw,48px);background:#fff;border:1px solid #d7ddd9;border-radius:6px;box-shadow:0 18px 45px rgba(23,51,46,.1)"><p style="margin:0;color:#1c5549;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:1px">EnquiryOps</p><h1 style="margin:12px 0 16px;font:600 clamp(34px,7vw,46px)/1.08 Georgia,serif">Private interview demonstration</h1><p style="margin:0;color:#596964">${message}</p>${error ? `<p role="alert" style="margin:20px 0 0;border-left:4px solid #a74732;padding:10px 12px;background:#fff3f0;color:#722f20;font-weight:700">${escapeHtml(error)}</p>` : ""}${form}<p style="margin:28px 0 0;color:#66746f;font-size:13px">Access is recorded only in a secure browser cookie. The demonstration does not store questionnaire answers.</p></main></body></html>`;
  return new Response(html, {
    status: unavailable ? 503 : status,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
      ...responseSecurityHeaders(env)
    }
  });
}

async function handleAccess(request, env) {
  if (!accessConfigured(env)) return accessPage(env);
  if (request.method === "GET") {
    if (await hasValidAccess(request, String(env.INTERVIEW_SESSION_SECRET))) {
      return Response.redirect(`${new URL(request.url).origin}/`, 303);
    }
    return accessPage(env);
  }
  if (request.method !== "POST") return accessPage(env, { error: "This address only accepts password submissions.", status: 405 });

  const requestUrl = new URL(request.url);
  const origin = request.headers.get("origin");
  if (origin && origin !== requestUrl.origin) return accessPage(env, { error: "The request could not be verified.", status: 403 });
  if (accessAttemptLimited(request)) return accessPage(env, { error: "Too many attempts were received. Please wait ten minutes and try again.", status: 429 });
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 4096) return accessPage(env, { error: "The password submission was too large.", status: 413 });

  let form;
  try {
    form = await request.formData();
  } catch {
    return accessPage(env, { error: "The password could not be read. Please try again.", status: 400 });
  }
  const password = String(form.get("password") || "").slice(0, 256);
  if (!await passwordMatches(password, String(env.INTERVIEW_ACCESS_PASSWORD))) {
    return accessPage(env, { error: "Password incorrect. Please check it and try again." });
  }

  const token = await createAccessToken(String(env.INTERVIEW_SESSION_SECRET));
  return new Response(null, {
    status: 303,
    headers: {
      location: "/",
      "set-cookie": `${accessCookieName}=${token}; Path=/; Max-Age=${accessSessionSeconds}; HttpOnly; Secure; SameSite=Lax`,
      "cache-control": "no-store",
      ...responseSecurityHeaders(env)
    }
  });
}

function handleLogout(request, env) {
  if (request.method !== "POST") return new Response(null, { status: 303, headers: { location: "/access", "cache-control": "no-store", ...responseSecurityHeaders(env) } });
  return new Response(null, {
    status: 303,
    headers: {
      location: "/access",
      "set-cookie": `${accessCookieName}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax`,
      "cache-control": "no-store",
      ...responseSecurityHeaders(env)
    }
  });
}

function responseSecurityHeaders(env) {
  return interviewMode(env)
    ? { ...securityHeaders, "x-robots-tag": "noindex, nofollow, noarchive" }
    : securityHeaders;
}

function prepareInterviewHtml(html, env) {
  if (!interviewMode(env)) return html;

  const withRobots = html.includes('<meta name="robots"')
    ? html.replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex, nofollow, noarchive">')
    : html.replace("<head>", '<head><meta name="robots" content="noindex, nofollow, noarchive">');

  return withRobots.replace(/<body([^>]*)>/, `<body$1>${interviewBanner}`);
}

function htmlResponse(html, env, cacheControl = "no-store") {
  return new Response(prepareInterviewHtml(html, env), {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": cacheControl,
      ...responseSecurityHeaders(env)
    }
  });
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      ...securityHeaders
    }
  });
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function resultPage({ ok, title, message, reference = "" }, env, status = 200) {
  const action = ok
    ? `<a href="${bookingUrl}" target="_blank" rel="noreferrer" style="display:inline-block;padding:14px 20px;background:#d4a83f;color:#17332e;text-decoration:none;font-weight:700">Choose a time in Proton Calendar</a><small style="display:block;margin-top:12px;color:#66746f">Proton Calendar opens in a new tab. Keep this page open while you book.</small>`
    : `<a href="/review" style="display:inline-block;padding:14px 20px;background:#d4a83f;color:#17332e;text-decoration:none;font-weight:700">Return to the questionnaire</a>`;
  const html = `<!doctype html><html lang="en-IE"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(title)} | EnquiryOps</title></head><body style="margin:0;background:#f4f2ec;color:#17332e;font:16px/1.6 Arial,sans-serif"><main style="width:min(620px,calc(100% - 40px));margin:10vh auto;padding:42px;background:white;border:1px solid #d7ddd9"><p style="color:#1c5549;font-weight:700;text-transform:uppercase;letter-spacing:1px">${ok ? "Step one complete" : "Please try again"}</p><h1 style="font:600 42px/1.1 Georgia,serif">${escapeHtml(title)}</h1><p style="color:#66746f">${escapeHtml(message)}</p>${reference ? `<p style="font-size:12px;color:#66746f">Reference: <strong>${escapeHtml(reference)}</strong></p>` : ""}<p style="margin-top:28px">${action}</p><p style="margin-top:30px;font-size:12px"><a href="/privacy" style="color:#1c5549">Privacy notice</a></p></main></body></html>`;
  return new Response(prepareInterviewHtml(html, env), {
    status,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", ...responseSecurityHeaders(env) }
  });
}

function encodeBase64(value) {
  const bytes = encoder.encode(value);
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function encodeHeader(value) {
  return `=?UTF-8?B?${encodeBase64(value)}?=`;
}

function cleanHeader(value, limit = 180) {
  return String(value || "").replace(/[\r\n]+/g, " ").trim().slice(0, limit);
}

function cleanText(value, limit) {
  return String(value || "").replace(/\0/g, "").trim().slice(0, limit);
}

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && !/[\r\n]/.test(value);
}

function createReference() {
  const date = new Date().toISOString().slice(0, 10).replaceAll("-", "");
  const bytes = crypto.getRandomValues(new Uint8Array(3));
  const suffix = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("").toUpperCase();
  return `EO${date}${suffix}`;
}

function createSmtpChannel(socket) {
  const reader = socket.readable.getReader();
  const writer = socket.writable.getWriter();
  const decoder = new TextDecoder();
  let buffer = "";

  async function readLine() {
    while (!buffer.includes("\r\n")) {
      const { value, done } = await reader.read();
      if (done) throw new Error("The email server closed the connection.");
      buffer += decoder.decode(value, { stream: true });
    }
    const index = buffer.indexOf("\r\n");
    const line = buffer.slice(0, index);
    buffer = buffer.slice(index + 2);
    return line;
  }

  async function readResponse() {
    const lines = [];
    let line;
    do {
      line = await readLine();
      lines.push(line);
    } while (/^\d{3}-/.test(line));
    const code = Number(lines.at(-1)?.slice(0, 3));
    if (!Number.isFinite(code)) throw new Error("The email server returned an invalid response.");
    return { code, lines };
  }

  async function command(value, expected) {
    await writer.write(encoder.encode(`${value}\r\n`));
    const response = await readResponse();
    if (!expected.includes(response.code)) throw new Error(`Email delivery failed with status ${response.code}.`);
    return response;
  }

  return {
    readResponse,
    command,
    async writeData(value) {
      await writer.write(encoder.encode(value));
    },
    release() {
      reader.releaseLock();
      writer.releaseLock();
    }
  };
}

function buildMessage({ from, to, replyTo, subject, body, reference }) {
  const safeFrom = cleanHeader(from);
  const safeTo = cleanHeader(to);
  const headers = [
    `From: EnquiryOps <${safeFrom}>`,
    `To: ${safeTo}`,
    replyTo ? `Reply-To: ${cleanHeader(replyTo)}` : null,
    `Subject: ${encodeHeader(subject)}`,
    `Date: ${new Date().toUTCString()}`,
    `Message-ID: <${reference.toLowerCase()}.${Date.now()}@enquiryops.ie>`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=UTF-8",
    "Content-Transfer-Encoding: 8bit"
  ].filter(Boolean);
  const dotSafeBody = body.replace(/^\./gm, "..");
  return `${headers.join("\r\n")}\r\n\r\n${dotSafeBody}\r\n.\r\n`;
}

async function sendThroughProton(env, messages) {
  const user = cleanHeader(env.PROTON_SMTP_USER);
  const token = String(env.PROTON_SMTP_TOKEN || "");
  const socket = connect(
    { hostname: "smtp.protonmail.ch", port: 587 },
    { secureTransport: "starttls", allowHalfOpen: true }
  );

  await socket.opened;
  let channel = createSmtpChannel(socket);
  const greeting = await channel.readResponse();
  if (greeting.code !== 220) throw new Error("The email server was not ready.");
  await channel.command("EHLO enquiryops.ie", [250]);
  await channel.command("STARTTLS", [220]);
  channel.release();

  const secureSocket = socket.startTls();
  await secureSocket.opened;
  channel = createSmtpChannel(secureSocket);
  await channel.command("EHLO enquiryops.ie", [250]);
  await channel.command("AUTH LOGIN", [334]);
  await channel.command(encodeBase64(user), [334]);
  await channel.command(encodeBase64(token), [235]);

  for (const message of messages) {
    await channel.command(`MAIL FROM:<${user}>`, [250]);
    await channel.command(`RCPT TO:<${message.to}>`, [250, 251]);
    await channel.command("DATA", [354]);
    await channel.writeData(buildMessage({ from: user, ...message }));
    const accepted = await channel.readResponse();
    if (accepted.code !== 250) throw new Error(`Email delivery failed with status ${accepted.code}.`);
  }

  try {
    await channel.command("QUIT", [221]);
  } finally {
    channel.release();
    await secureSocket.close();
  }
}

function rateLimit(request) {
  const key = request.headers.get("CF-Connecting-IP") || "unknown";
  const now = Date.now();
  const windowStart = now - 10 * 60 * 1000;

  for (const [storedKey, times] of recentSubmissions) {
    const active = times.filter((time) => time > windowStart);
    if (active.length) recentSubmissions.set(storedKey, active);
    else recentSubmissions.delete(storedKey);
  }

  const recent = (recentSubmissions.get(key) || []).filter((time) => time > windowStart);
  recent.push(now);
  recentSubmissions.set(key, recent);
  return recent.length > 6;
}

function formatInternalBody(lead) {
  return [
    "NEW WORKFLOW REVIEW QUESTIONNAIRE",
    "",
    `Reference: ${lead.reference}`,
    `Status: Needs booking`,
    `Received: ${new Date().toLocaleString("en-IE", { timeZone: "Europe/Dublin" })}`,
    "",
    `Name: ${lead.name}`,
    `Email: ${lead.email}`,
    `Business: ${lead.business}`,
    `Team size: ${lead.teamSize}`,
    "",
    "Areas of opportunity:",
    lead.opportunities.length ? lead.opportunities.map((item) => `* ${item}`).join("\n") : "Not specified",
    "",
    "Systems involved:",
    lead.systems || "Not specified",
    "",
    "Biggest friction:",
    lead.friction,
    "",
    "Useful improvement:",
    lead.improvement || "Not specified",
    "",
    `Current AI use: ${lead.aiUse || "Not specified"}`,
    "",
    "NEXT ACTION",
    "Match this email address to the Proton Calendar booking, then change the lead label to Ready for review.",
    "If the customer booked without completing a questionnaire, send them to https://enquiryops.ie/review"
  ].join("\n");
}

function formatConfirmationBody(lead) {
  return [
    `Hello ${lead.name},`,
    "",
    "Thank you for completing the EnquiryOps workflow questionnaire.",
    "",
    "The final step is to choose a suitable time for your free 30 minute workflow review:",
    bookingUrl,
    "",
    "Please use the same email address when booking so your answers and appointment stay together.",
    "",
    `Your reference is ${lead.reference}.`,
    "",
    "If no available time suits you, reply to this email and we will find an alternative.",
    "",
    "Andrew",
    "EnquiryOps",
    "hello@enquiryops.ie",
    "",
    "Privacy notice: https://enquiryops.ie/privacy"
  ].join("\n");
}

function formatBookingStatusBody(update) {
  const booked = update.status === "booked";
  return [
    "CUSTOMER BOOKING UPDATE",
    "",
    `Reference: ${update.reference}`,
    `Customer selected: ${booked ? "I have booked" : "I will book later"}`,
    `Received: ${new Date().toLocaleString("en-IE", { timeZone: "Europe/Dublin" })}`,
    "",
    `Name: ${update.name}`,
    `Email: ${update.email}`,
    `Business: ${update.business}`,
    "",
    booked
      ? "Check Proton Calendar for the official appointment confirmation, then label the original questionnaire Ready for review."
      : "Keep the original questionnaire labelled Needs booking. The customer has the booking link in their confirmation email.",
    "",
    "This update is the customer's selection on the EnquiryOps website. Proton Calendar remains the official booking record."
  ].join("\n");
}

async function handleBookingStatus(request, env) {
  if (request.method !== "POST") return jsonResponse({ ok: false, message: "This address only accepts booking updates." }, 405);

  const requestUrl = new URL(request.url);
  const origin = request.headers.get("origin");
  if (origin && origin !== requestUrl.origin) return jsonResponse({ ok: false, message: "The update could not be verified." }, 403);
  if (rateLimit(request)) return jsonResponse({ ok: false, message: "Too many attempts were received. Please wait a few minutes and try again." }, 429);
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 10000) return jsonResponse({ ok: false, message: "The update was too large." }, 413);

  let form;
  try {
    form = await request.formData();
  } catch {
    return jsonResponse({ ok: false, message: "The booking update could not be read." }, 400);
  }

  const update = {
    reference: cleanHeader(form.get("reference"), 24).toUpperCase(),
    name: cleanText(form.get("name"), 100),
    email: cleanHeader(form.get("email"), 180).toLowerCase(),
    business: cleanText(form.get("business"), 140),
    status: cleanText(form.get("status"), 20)
  };

  if (!/^EO\d{8}[A-F0-9]{6}$/.test(update.reference) || !update.name || !isEmail(update.email) || !update.business || !["booked", "later"].includes(update.status)) {
    return jsonResponse({ ok: false, message: "The booking update was incomplete. Please email hello@enquiryops.ie." }, 400);
  }

  const preview = enabled(env.FORM_PREVIEW_MODE);
  if (preview) return jsonResponse({ ok: true, preview: true });

  const smtpUser = cleanHeader(env.PROTON_SMTP_USER);
  const smtpToken = String(env.PROTON_SMTP_TOKEN || "");
  const recipient = cleanHeader(env.LEAD_RECIPIENT_EMAIL || "hello@enquiryops.ie");
  if (!isEmail(smtpUser) || !smtpToken || !isEmail(recipient)) {
    return jsonResponse({ ok: false, message: "Online delivery is not available yet. Please email hello@enquiryops.ie instead." }, 503);
  }

  try {
    const booked = update.status === "booked";
    await sendThroughProton(env, [{
      to: recipient,
      replyTo: update.email,
      subject: `${booked ? "[Customer says booked]" : "[Plans to book later]"} ${update.business} | ${update.reference}`,
      body: formatBookingStatusBody(update),
      reference: `${update.reference}.booking-status`
    }]);
    return jsonResponse({ ok: true, preview: false });
  } catch (error) {
    console.error("Booking status delivery failed", error instanceof Error ? error.message : "Unknown SMTP error");
    return jsonResponse({ ok: false, message: "Your update could not be delivered. Please try again or email hello@enquiryops.ie." }, 502);
  }
}

async function handleReview(request, env) {
  const wantsJson = request.headers.get("accept")?.includes("application/json");
  const respond = (data, status = 200) => wantsJson
    ? jsonResponse(data, status)
    : resultPage({
        ok: data.ok,
        title: data.ok ? "Now choose a time for your review." : "Your answers were not sent.",
        message: data.message,
        reference: data.reference
      }, env, status);

  if (request.method !== "POST") return respond({ ok: false, message: "This address only accepts questionnaire submissions." }, 405);
  const requestUrl = new URL(request.url);
  const origin = request.headers.get("origin");
  if (origin && origin !== requestUrl.origin) return respond({ ok: false, message: "The submission could not be verified." }, 403);
  if (rateLimit(request)) return respond({ ok: false, message: "Too many attempts were received. Please wait a few minutes and try again." }, 429);
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 50000) return respond({ ok: false, message: "The submission was too large." }, 413);

  let form;
  try {
    form = await request.formData();
  } catch {
    return respond({ ok: false, message: "The questionnaire could not be read." }, 400);
  }

  if (cleanText(form.get("website"), 200)) return respond({ ok: true, message: "Thank you.", reference: createReference() });

  const lead = {
    reference: createReference(),
    name: cleanText(form.get("name"), 100),
    email: cleanHeader(form.get("email"), 180).toLowerCase(),
    business: cleanText(form.get("business"), 140),
    teamSize: cleanText(form.get("teamSize"), 30),
    opportunities: form.getAll("opportunity").map((value) => cleanText(value, 80)).filter(Boolean).slice(0, 8),
    systems: cleanText(form.get("systems"), 1200),
    friction: cleanText(form.get("friction"), 1800),
    improvement: cleanText(form.get("improvement"), 1200),
    aiUse: cleanText(form.get("aiUse"), 80)
  };

  if (!lead.name || !isEmail(lead.email) || !lead.business || !lead.teamSize || !lead.friction) {
    return respond({ ok: false, message: "Please complete every required field." }, 400);
  }

  const preview = enabled(env.FORM_PREVIEW_MODE);
  if (preview) {
    return respond({
      ok: true,
      preview: true,
      reference: lead.reference,
      message: "Private preview only. Your answers were not emailed or stored."
    });
  }

  const smtpUser = cleanHeader(env.PROTON_SMTP_USER);
  const smtpToken = String(env.PROTON_SMTP_TOKEN || "");
  const recipient = cleanHeader(env.LEAD_RECIPIENT_EMAIL || "hello@enquiryops.ie");
  if (!isEmail(smtpUser) || !smtpToken || !isEmail(recipient)) {
    return respond({ ok: false, message: "Online delivery is not available yet. Please email hello@enquiryops.ie instead." }, 503);
  }

  try {
    await sendThroughProton(env, [
      {
        to: recipient,
        replyTo: lead.email,
        subject: `[Needs booking] Workflow review | ${lead.business} | ${lead.name}`,
        body: formatInternalBody(lead),
        reference: `${lead.reference}.internal`
      },
      {
        to: lead.email,
        replyTo: "hello@enquiryops.ie",
        subject: "Your EnquiryOps questionnaire is complete",
        body: formatConfirmationBody(lead),
        reference: `${lead.reference}.confirmation`
      }
    ]);
    return respond({
      ok: true,
      preview: false,
      reference: lead.reference,
      message: "Your answers have been sent. Please use the same email address when booking."
    });
  } catch (error) {
    console.error("Workflow review delivery failed", error instanceof Error ? error.message : "Unknown SMTP error");
    return respond({ ok: false, message: "Your answers could not be delivered. Please try again or email hello@enquiryops.ie." }, 502);
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "www.enquiryops.ie") {
      return new Response(null, {
        status: 301,
        headers: {
          location: `https://enquiryops.ie${url.pathname}${url.search}`,
          "cache-control": "public, max-age=3600",
          ...responseSecurityHeaders(env)
        }
      });
    }
    if (interviewMode(env)) {
      if (url.pathname === "/access") return handleAccess(request, env);
      if (url.pathname === "/access/logout") return handleLogout(request, env);
      if (!accessConfigured(env)) return accessPage(env);
      if (!await hasValidAccess(request, String(env.INTERVIEW_SESSION_SECRET))) return accessPage(env);
    }
    if (url.pathname === "/api/workflow-review") return handleReview(request, env);
    if (url.pathname === "/api/booking-status") return handleBookingStatus(request, env);
    if (url.pathname === "/opengraph-image.svg") {
      return new Response(socialImage, { headers: { "content-type": "image/svg+xml; charset=utf-8", "cache-control": "public, max-age=86400", ...responseSecurityHeaders(env) } });
    }
    if (url.pathname === "/favicon.svg") {
      return new Response(favicon, { headers: { "content-type": "image/svg+xml; charset=utf-8", "cache-control": "public, max-age=604800", ...responseSecurityHeaders(env) } });
    }
    if (url.pathname === "/robots.txt") {
      const body = interviewMode(env) ? "User-agent: *\nDisallow: /\n" : robotsText;
      const cacheControl = interviewMode(env) ? "no-store" : "public, max-age=3600";
      return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": cacheControl, ...responseSecurityHeaders(env) } });
    }
    if (url.pathname === "/sitemap.xml") {
      return new Response(sitemapXml, { headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "no-store", ...responseSecurityHeaders(env) } });
    }
    if (url.pathname === "/andrew-english.webp") {
      return new Response(founderImageBytes, { headers: { "content-type": "image/webp", "cache-control": "public, max-age=31536000, immutable", ...responseSecurityHeaders(env) } });
    }
    if (url.pathname === "/" || url.pathname === "/index.html") return htmlResponse(homepage, env);
    if (url.pathname === "/review" || url.pathname === "/review/" || url.pathname === "/review/index.html") {
      const previewMode = enabled(env.FORM_PREVIEW_MODE);
      const html = previewMode
        ? reviewPage.replaceAll('data-preview-mode="off"', 'data-preview-mode="on"')
        : reviewPage;
      return htmlResponse(html, env);
    }
    if (url.pathname === "/privacy" || url.pathname === "/privacy/" || url.pathname === "/privacy/index.html") return htmlResponse(privacyPage, env);
    if (url.pathname === "/business-information" || url.pathname === "/business-information/" || url.pathname === "/business-information/index.html") return htmlResponse(businessInformationPage, env);
    if (url.pathname === "/website-terms" || url.pathname === "/website-terms/" || url.pathname === "/website-terms/index.html") return htmlResponse(websiteTermsPage, env);
    return new Response(prepareInterviewHtml(notFoundPage, env), { status: 404, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", ...responseSecurityHeaders(env) } });
  }
};
