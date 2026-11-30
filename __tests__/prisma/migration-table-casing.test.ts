/**
 * Guard: migration SQL must use the exact PascalCase model name for tables.
 * Migrations generated against XAMPP on Windows (lower_case_table_names=1) come out
 * lowercase (`notification`), which fails on staging MariaDB on Linux (case-sensitive).
 */
import fs from "fs";
import path from "path";

const root = path.join(__dirname, "..", "..");
const schema = fs.readFileSync(path.join(root, "prisma", "schema.prisma"), "utf8");
const models = [...schema.matchAll(/^model\s+(\w+)/gm)].map((m) => m[1]);
const byLower = new Map(models.map((m) => [m.toLowerCase(), m]));

const migrationsDir = path.join(root, "prisma", "migrations");
const files = fs
  .readdirSync(migrationsDir, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => path.join(migrationsDir, d.name, "migration.sql"))
  .filter((f) => fs.existsSync(f));

const TABLE_REF = /\b(?:TABLE|ON|REFERENCES|INTO|UPDATE|FROM|JOIN)\s+`(\w+)`/gi;

describe("migration table-name casing", () => {
  it("finds models and migrations", () => {
    expect(models.length).toBeGreaterThan(0);
    expect(files.length).toBeGreaterThan(0);
  });

  it.each(files.map((f) => [path.relative(root, f), f]))("%s uses PascalCase table names", (_rel, file) => {
    const sql = fs.readFileSync(file, "utf8");
    const bad = [...sql.matchAll(TABLE_REF)]
      .map((m) => m[1])
      .filter((name) => byLower.has(name.toLowerCase()) && byLower.get(name.toLowerCase()) !== name)
      .map((name) => `\`${name}\` should be \`${byLower.get(name.toLowerCase())}\``);
    expect(bad).toEqual([]);
  });
});
