#!/usr/bin/env node
/**
 * Upload one lesson video (or any file) to the library's R2 bucket.
 *
 * Credentials never appear on the command line. They are read from files that
 * the Instinct vault writes into the sandbox:
 *
 *   R2_ACCESS_KEY_ID_FILE      path to a file holding the access key id
 *   R2_SECRET_ACCESS_KEY_FILE  path to a file holding the secret access key
 *   R2_ENDPOINT                https://<account-id>.r2.cloudflarestorage.com
 *   R2_BUCKET                  bucket name, e.g. arabic-cs-library-video
 *
 * Usage:
 *   node scripts/video/upload-r2.mjs <file> <key> [--cache-control=...]
 *
 * Example:
 *   R2_ENDPOINT=https://abc123.r2.cloudflarestorage.com \
 *   R2_BUCKET=arabic-cs-library-video \
 *   R2_ACCESS_KEY_ID_FILE=/home/sandbox/.vault/r2-uploader/username \
 *   R2_SECRET_ACCESS_KEY_FILE=/home/sandbox/.vault/r2-uploader/password \
 *   node scripts/video/upload-r2.mjs \
 *     video/out/crafting-interpreters/scanning.mp4 \
 *     crafting-interpreters/scanning.mp4
 *
 * Prints the object key and the public URL shape it will be served at.
 */

import { createHash, createHmac } from "node:crypto";
import { readFileSync, statSync } from "node:fs";
import { extname } from "node:path";

const MIME = {
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".m4v": "video/x-m4v",
  ".vtt": "text/vtt",
  ".srt": "application/x-subrip",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".json": "application/json",
};

function die(message) {
  console.error(`upload-r2: ${message}`);
  process.exit(1);
}

function readSecret(envName) {
  const path = process.env[envName];
  if (!path) die(`${envName} is not set`);
  const value = readFileSync(path, "utf8").trim();
  if (!value) die(`${envName} points at an empty file`);
  return value;
}

function sha256Hex(data) {
  return createHash("sha256").update(data).digest("hex");
}

function hmac(key, data) {
  return createHmac("sha256", key).update(data).digest();
}

function signedHeaders({ method, host, path, payloadHash, headers, region,
  service, accessKeyId, secretAccessKey }) {
  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, "");
  const dateStamp = amzDate.slice(0, 8);

  headers["x-amz-date"] = amzDate;
  headers["x-amz-content-sha256"] = payloadHash;

  const sortedKeys = Object.keys(headers)
    .map((k) => k.toLowerCase())
    .sort();
  const canonicalHeaders = sortedKeys
    .map((k) => `${k}:${String(headers[k]).trim()}\n`)
    .join("");
  const signedHeaderNames = sortedKeys.join(";");

  const canonicalRequest = [
    method,
    path,
    "",
    canonicalHeaders,
    signedHeaderNames,
    payloadHash,
  ].join("\n");

  const scope = `${dateStamp}/${region}/${service}/aws4_request`;
  const stringToSign = [
    "AWS4-HMAC-SHA256",
    amzDate,
    scope,
    sha256Hex(canonicalRequest),
  ].join("\n");

  const kDate = hmac(`AWS4${secretAccessKey}`, dateStamp);
  const kRegion = hmac(kDate, region);
  const kService = hmac(kRegion, service);
  const kSigning = hmac(kService, "aws4_request");
  const signature = createHmac("sha256", kSigning)
    .update(stringToSign)
    .digest("hex");

  headers.Authorization =
    `AWS4-HMAC-SHA256 Credential=${accessKeyId}/${scope}, ` +
    `SignedHeaders=${signedHeaderNames}, Signature=${signature}`;
  return headers;
}

async function main() {
  const [file, key, ...rest] = process.argv.slice(2);
  if (!file || !key) die("usage: upload-r2.mjs <file> <key> [--cache-control=…]");

  const endpoint = process.env.R2_ENDPOINT;
  const bucket = process.env.R2_BUCKET;
  if (!endpoint) die("R2_ENDPOINT is not set");
  if (!bucket) die("R2_BUCKET is not set");

  const accessKeyId = readSecret("R2_ACCESS_KEY_ID_FILE");
  const secretAccessKey = readSecret("R2_SECRET_ACCESS_KEY_FILE");

  const cacheControl =
    rest.find((a) => a.startsWith("--cache-control="))?.split("=")[1] ||
    "public, max-age=31536000, immutable";

  const size = statSync(file).size;
  if (size > 1024 * 1024 * 1024) {
    die("file is over 1 GiB; this script reads the whole file, use multipart");
  }
  const body = readFileSync(file);
  const payloadHash = sha256Hex(body);
  const url = new URL(`${endpoint.replace(/\/$/, "")}/${bucket}/${key}`);

  const headers = {
    host: url.host,
    "content-type": MIME[extname(file).toLowerCase()] || "application/octet-stream",
    "content-length": String(body.length),
    "cache-control": cacheControl,
  };

  const signed = signedHeaders({
    method: "PUT",
    host: url.host,
    path: url.pathname,
    payloadHash,
    headers,
    region: "auto",
    service: "s3",
    accessKeyId,
    secretAccessKey,
  });

  const response = await fetch(url, {
    method: "PUT",
    headers: signed,
    body,
  });

  if (!response.ok) {
    const text = await response.text();
    die(`PUT failed: ${response.status} ${text.slice(0, 400)}`);
  }

  console.log(JSON.stringify({
    bucket,
    key,
    bytes: size,
    contentType: signed["content-type"],
    etag: response.headers.get("etag"),
    publicPath: `/${key}`,
    note: "public URL = <bucket public host>/<key>",
  }, null, 2));
}

main().catch((error) => die(error.stack || String(error)));
