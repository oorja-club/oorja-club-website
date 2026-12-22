import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createBackendServer } from "../backend/server.mjs";

const TINY_PNG_DATA_URL =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=";

test("Backend server enforces auth, cascades batch renames, supports CRUD and uploads", async () => {
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), "oorja-backend-test-"));
  const dataDir = path.join(tempRoot, "data");
  const uploadsDir = path.join(tempRoot, "uploads");
  const seedPath = path.resolve(process.cwd(), "public/data/club-data.json");

  const app = createBackendServer({
    rootDir: process.cwd(),
    dataDir,
    uploadsDir,
    seedPath,
    syncPublicJson: false,
  });

  await new Promise<void>((resolve) => app.server.listen(0, "127.0.0.1", () => resolve()));
  const address = app.server.address();
  assert.ok(address && typeof address === "object");
  const baseUrl = `http://127.0.0.1:${address.port}`;

  try {
    // 1. Health & uninitialized status
    const health = await fetch(`${baseUrl}/api/health`).then((r) => r.json());
    assert.equal(health.ok, true);
    assert.equal(health.engine, "sqlite");

    const status0 = await fetch(`${baseUrl}/api/auth/status`).then((r) => r.json());
    assert.equal(status0.configured, false);

    // 2. Unauthenticated mutation rejected
    const unauth = await fetch(`${baseUrl}/api/content/site`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tagline: "Unauthorized Change" }),
    });
    assert.equal(unauth.status, 401);

    // 3. Initial setup + second setup rejected + login verification
    const badSetup = await fetch(`${baseUrl}/api/auth/setup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: "123" }),
    });
    assert.equal(badSetup.status, 400);

    const setup = await fetch(`${baseUrl}/api/auth/setup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: "oorja-admin-secret" }),
    });
    assert.equal(setup.status, 201);
    const { token } = await setup.json();
    assert.ok(token.length > 20);

    const secondSetup = await fetch(`${baseUrl}/api/auth/setup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: "another-password" }),
    });
    assert.equal(secondSetup.status, 409);

    const badLogin = await fetch(`${baseUrl}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: "wrong-password" }),
    });
    assert.equal(badLogin.status, 401);

    const goodLogin = await fetch(`${baseUrl}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: "oorja-admin-secret" }),
    });
    assert.equal(goodLogin.status, 200);
    const authHeaders = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };

    // 4. Create batch + member + cascade rename batch
    const batchRes = await fetch(`${baseUrl}/api/content/batches`, {
      method: "POST",
      headers: authHeaders,
      body: JSON.stringify({
        id: "batch-2k27",
        name: "Batch 2K27",
        subtitle: "Incoming Innovators",
        status: "Active",
        order: 5,
      }),
    });
    assert.equal(batchRes.status, 201);

    const memberRes = await fetch(`${baseUrl}/api/content/members`, {
      method: "POST",
      headers: authHeaders,
      body: JSON.stringify({
        id: "mem-test-2k27",
        name: "Aarav Verma",
        role: "Embedded Systems Member",
        wing: "Technical & Innovation",
        batch: "Batch 2K27",
        detail: "Building grid telemetry prototypes.",
        handle: "@aarav.bitp",
        accent: "blue",
        tier: "member",
      }),
    });
    assert.equal(memberRes.status, 201);
    const createdMember = (await memberRes.json()).member;
    assert.equal(createdMember.initials, "AV");

    const renameRes = await fetch(`${baseUrl}/api/content/batches/batch-2k27`, {
      method: "PUT",
      headers: authHeaders,
      body: JSON.stringify({
        name: "Batch 2027",
        subtitle: "Renamed Cohort",
      }),
    });
    assert.equal(renameRes.status, 200);

    // 5. Image upload & raw binary Magazine PDF upload + range/download streaming
    const uploadRes = await fetch(`${baseUrl}/api/upload`, {
      method: "POST",
      headers: authHeaders,
      body: JSON.stringify({
        filename: "Aarav Portrait",
        dataUrl: TINY_PNG_DATA_URL,
      }),
    });
    assert.equal(uploadRes.status, 201);
    const { url: uploadUrl } = await uploadRes.json();
    assert.ok(uploadUrl.startsWith("/uploads/"));

    const uploadedFile = await fetch(`${baseUrl}${uploadUrl}`);
    assert.equal(uploadedFile.status, 200);
    assert.equal(uploadedFile.headers.get("content-type"), "image/png");

    // Reject non-PDF spoofed with application/pdf
    const fakePdfRes = await fetch(`${baseUrl}/api/upload?filename=bad.pdf`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/pdf",
      },
      body: Buffer.from("NOT_A_PDF_HEADER"),
    });
    assert.equal(fakePdfRes.status, 400);

    const samplePdfBytes = Buffer.from("%PDF-1.4\n1 0 obj\n<<>>\nendobj\ntrailer\n<<>>\n%%EOF\n");
    const pdfUploadRes = await fetch(`${baseUrl}/api/upload?filename=spark-vol-1.pdf`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/pdf",
      },
      body: samplePdfBytes,
    });
    assert.equal(pdfUploadRes.status, 201);
    const pdfPayload = await pdfUploadRes.json();
    assert.ok(pdfPayload.url.endsWith(".pdf"));
    assert.equal(pdfPayload.sizeBytes, samplePdfBytes.length);

    const pdfInline = await fetch(`${baseUrl}${pdfPayload.url}`);
    assert.equal(pdfInline.status, 200);
    assert.equal(pdfInline.headers.get("content-type"), "application/pdf");
    assert.match(pdfInline.headers.get("content-disposition") || "", /^inline;/);

    const pdfRange = await fetch(`${baseUrl}${pdfPayload.url}`, {
      headers: { Range: "bytes=0-4" },
    });
    assert.equal(pdfRange.status, 206);
    assert.equal(await pdfRange.text(), "%PDF-");

    const pdfDownload = await fetch(`${baseUrl}${pdfPayload.url}?download=1`);
    assert.equal(pdfDownload.status, 200);
    assert.match(pdfDownload.headers.get("content-disposition") || "", /^attachment;/);

    const magSaveRes = await fetch(`${baseUrl}/api/content/magazine`, {
      method: "PUT",
      headers: authHeaders,
      body: JSON.stringify({
        edition: {
          pdfUrl: pdfPayload.url,
          pdfName: "SPARK-Volume-1.pdf",
          pdfSizeBytes: pdfPayload.sizeBytes,
        },
      }),
    });
    assert.equal(magSaveRes.status, 200);

    // 5b. Announcements CRUD + section visibility update
    const createAnnRes = await fetch(`${baseUrl}/api/content/announcements`, {
      method: "POST",
      headers: authHeaders,
      body: JSON.stringify({
        title: "SPARK Hackathon Registration Live",
        summary: "Submit team details by Friday.",
        category: "Event",
        dateLabel: "FRIDAY",
        ctaLabel: "Apply",
        ctaUrl: "#connect",
        pinned: true,
        active: true,
        tone: "red",
      }),
    });
    assert.equal(createAnnRes.status, 201);
    const createdAnn = (await createAnnRes.json()).announcement;

    const updAnnRes = await fetch(`${baseUrl}/api/content/announcements/${createdAnn.id}`, {
      method: "PUT",
      headers: authHeaders,
      body: JSON.stringify({ title: "SPARK Hackathon Registration Extended" }),
    });
    assert.equal(updAnnRes.status, 200);

    const siteSecRes = await fetch(`${baseUrl}/api/content/site`, {
      method: "PUT",
      headers: authHeaders,
      body: JSON.stringify({
        sections: {
          announcements: {
            visible: false,
            heading: "Custom Notices Heading",
            subtitle: "Updated subtitle",
          },
        },
      }),
    });
    assert.equal(siteSecRes.status, 200);

    const checkAnn = await fetch(`${baseUrl}/api/content`).then((r) => r.json());
    assert.equal(checkAnn.magazine.edition.pdfUrl, pdfPayload.url);
    assert.equal(checkAnn.siteConfig.sections.announcements.visible, false);
    assert.equal(checkAnn.siteConfig.sections.announcements.heading, "Custom Notices Heading");
    assert.ok(
      (checkAnn.announcements as Array<{ title: string }>).some(
        (a) => a.title === "SPARK Hackathon Registration Extended"
      )
    );

    const delAnnRes = await fetch(`${baseUrl}/api/content/announcements/${createdAnn.id}`, {
      method: "DELETE",
      headers: authHeaders,
    });
    assert.equal(delAnnRes.status, 200);

    // 6. Verify content reflects batch rename cascade & filter query
    const filtered = await fetch(
      `${baseUrl}/api/content?batch=${encodeURIComponent("Batch 2027")}`
    ).then((r) => r.json());
    assert.equal(filtered.members.length, 1);
    assert.equal(filtered.members[0].name, "Aarav Verma");
    assert.equal(filtered.members[0].batch, "Batch 2027");

    // 7. Site config & cleanup member delete
    await fetch(`${baseUrl}/api/content/site`, {
      method: "PUT",
      headers: authHeaders,
      body: JSON.stringify({ tagline: "Updated Live Tagline" }),
    });
    const delRes = await fetch(`${baseUrl}/api/content/members/mem-test-2k27`, {
      method: "DELETE",
      headers: authHeaders,
    });
    assert.equal(delRes.status, 200);

    // 8. Vercel preview origin CORS header check
    const corsRes = await fetch(`${baseUrl}/api/content`, {
      headers: { Origin: "https://oorja-club-preview.vercel.app" },
    });
    assert.equal(
      corsRes.headers.get("access-control-allow-origin"),
      "https://oorja-club-preview.vercel.app"
    );

    // 9. Public Inquiry submission -> Admin Inbox management
    const badInq = await fetch(`${baseUrl}/api/inquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "A", contact: "x", message: "hi" }),
    });
    assert.equal(badInq.status, 400);

    const goodInq = await fetch(`${baseUrl}/api/inquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Rohan Kumar",
        contact: "btech10234.25@bitmesra.ac.in",
        batch: "Batch 2K25",
        topic: "Join Oorja Club",
        message: "Interested in Technical & Innovation projects.",
      }),
    });
    assert.equal(goodInq.status, 201);
    const { inquiry } = await goodInq.json();

    const unauthInbox = await fetch(`${baseUrl}/api/inquiries`);
    assert.equal(unauthInbox.status, 401);

    const inboxRes = await fetch(`${baseUrl}/api/inquiries`, {
      headers: authHeaders,
    }).then((r) => r.json());
    assert.equal(inboxRes.inquiries.length, 1);
    assert.equal(inboxRes.inquiries[0].status, "new");

    const markRes = await fetch(`${baseUrl}/api/inquiries/${inquiry.id}`, {
      method: "PUT",
      headers: authHeaders,
      body: JSON.stringify({ status: "reviewed" }),
    }).then((r) => r.json());
    assert.equal(markRes.inquiry.status, "reviewed");

    const delInq = await fetch(`${baseUrl}/api/inquiries/${inquiry.id}`, {
      method: "DELETE",
      headers: authHeaders,
    });
    assert.equal(delInq.status, 200);

    // 10. Passcode rotation & login with new passcode
    const rotRes = await fetch(`${baseUrl}/api/auth/password`, {
      method: "POST",
      headers: authHeaders,
      body: JSON.stringify({
        currentPassword: "oorja-admin-secret",
        newPassword: "oorja-rotated-2027",
      }),
    });
    assert.equal(rotRes.status, 200);

    const loginRotated = await fetch(`${baseUrl}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: "oorja-rotated-2027" }),
    });
    assert.equal(loginRotated.status, 200);

    const finalContent = await fetch(`${baseUrl}/api/content`).then((r) => r.json());
    assert.equal(finalContent.siteConfig.tagline, "Updated Live Tagline");
    assert.ok(
      !(finalContent.members as Array<{ id: string }>).some(
        (m) => m.id === "mem-test-2k27"
      )
    );
  } finally {
    await app.close();
    fs.rmSync(tempRoot, { recursive: true, force: true });
  }
});
