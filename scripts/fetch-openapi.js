const path = require("node:path");
const { writeFile } = require("node:fs/promises");
const YAML = require("yaml");

const schemaUrl =
  process.env.OPENAPI_JSON_URL ?? "http://localhost:8081/api/schema";
const outputPath = path.resolve(__dirname, "../docs/openapi.yaml");

async function main() {
  const response = await fetch(schemaUrl);
  if (!response.ok) {
    throw new Error(
      `Request to ${schemaUrl} failed with status ${response.status}`,
    );
  }

  const spec = await response.json();
  if (
    spec === null ||
    typeof spec !== "object" ||
    Array.isArray(spec) ||
    typeof spec.openapi !== "string"
  ) {
    throw new Error(`Response from ${schemaUrl} is not an OpenAPI document`);
  }

  await writeFile(outputPath, YAML.stringify(spec));
  console.log(`Saved OpenAPI schema to ${outputPath}`);
}

main().catch((error) => {
  console.error(`Failed to fetch OpenAPI schema: ${error.message}`);
  process.exitCode = 1;
});
