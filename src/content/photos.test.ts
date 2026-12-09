import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import messages from "../messages/pt.json";
import { photoFile, photos, type PhotoName } from "./photos";

const names = Object.keys(photos) as PhotoName[];
const imagesDir = path.resolve(import.meta.dirname, "../../public/images");

describe("registro de fotos", () => {
  it.each(names)("%s: o arquivo existe se, e somente se, a foto está importada", (name) => {
    const onDisk = existsSync(path.join(imagesDir, photoFile[name]));
    expect(onDisk).toBe(photos[name] !== null);
  });

  it("toda foto tem texto alternativo em pt", () => {
    const alts = messages.Photos as Record<string, string>;
    const missing = names.filter((name) => !alts[name]?.trim());
    expect(missing).toEqual([]);
  });
});
