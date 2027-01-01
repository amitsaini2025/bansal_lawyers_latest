import test from "node:test";
import assert from "node:assert/strict";
import {
  createArticleSchema,
  createBailInVictoriaBlogGraphSchema,
  createHomePageGraphSchema,
  createHowToAppealVisaRefusalArtBlogGraphSchema,
  createIndianLawyersBallaratPageGraphSchema,
  createIndianLawyersGeelongPageGraphSchema,
} from "../lib/schema.ts";

const organizationId = "https://www.bansallawyers.com.au/#organization";

function firmNode(schema) {
  const graph = schema["@graph"] ?? [schema];
  return graph.find((node) => node["@id"] === organizationId && node["@type"] === "LegalService");
}

test("firm author is an Organization and lawyer author stays a Person", () => {
  const firmArticle = createArticleSchema({
    title: "Firm post",
    description: "Firm authored article",
    path: "/blog/firm-post",
    authorName: "Bansal Lawyers",
  });
  assert.equal(firmArticle.author["@type"], "Organization");
  assert.equal(firmArticle.author["@id"], organizationId);
  assert.equal(firmArticle.author.name, "Bansal Lawyers");

  const lawyerArticle = createArticleSchema({
    title: "Lawyer post",
    description: "Lawyer authored article",
    path: "/blog/lawyer-post",
    authorName: "Ajay Bansal",
  });
  assert.equal(lawyerArticle.author["@type"], "Person");
  assert.equal(lawyerArticle.author.name, "Ajay Bansal");
  assert.equal(lawyerArticle.author.url, "https://www.bansallawyers.com.au/about/ajay-bansal");
});

test("bail and ART posts include the firm author", () => {
  const bail = createBailInVictoriaBlogGraphSchema([]);
  const bailPost = bail["@graph"].find((node) => node["@type"] === "BlogPosting");
  assert.equal(bailPost.author["@type"], "Organization");
  assert.equal(bailPost.author["@id"], organizationId);

  const art = createHowToAppealVisaRefusalArtBlogGraphSchema([]);
  const artPost = art["@graph"].find((node) => node["@type"] === "BlogPosting");
  assert.equal(artPost.author["@type"], "Organization");
  assert.equal(artPost.author["@id"], organizationId);
  assert.equal(artPost.publisher["@id"], organizationId);
});

test("homepage, Geelong and Ballarat share one firm identity with address and hours", () => {
  const pages = [
    createHomePageGraphSchema([]),
    createIndianLawyersGeelongPageGraphSchema([]),
    createIndianLawyersBallaratPageGraphSchema([]),
  ];

  for (const page of pages) {
    const firm = firmNode(page);
    assert.ok(firm, "expected LegalService #organization");
    assert.equal(firm.address.streetAddress, "Level 8, 278 Collins Street");
    assert.deepEqual(firm.telephone, ["1300 226 725", "0422 905 860"]);
    assert.equal(firm.openingHoursSpecification.opens, "09:30");
    assert.equal(firm.openingHoursSpecification.closes, "18:00");
    assert.equal(
      page["@graph"].some((node) => String(node["@id"] || "").includes("#legalservice")),
      false
    );
  }
});
