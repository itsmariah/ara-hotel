import { ImageResponse } from "next/og";
import sharp from "sharp";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { photoFile, photos, type PhotoName } from "@/content/photos";

/** Tamanho padrão de Open Graph (WhatsApp, LinkedIn, iMessage, X). */
export const ogSize = { width: 1200, height: 630 };
/** JPEG: o next/og gera PNG (~2 MB com foto), e apps de mensagem ignoram imagens pesadas. */
export const ogContentType = "image/jpeg";

const root = process.cwd();
// Lidos uma vez, no carregamento do módulo: não dependem da página pedida.
const [serif, logo] = await Promise.all([
  readFile(join(root, "assets/fonts/cormorant-garamond-latin-500-normal.woff")),
  readFile(join(root, "public/brand/logos/ara-horizontal-linen.svg"), "base64"),
]);

type OgInput = {
  title: string;
  /** Foto de fundo. Se ainda não existir, usa a foto de abertura do site. */
  photo?: PhotoName;
};

/** Imagem de compartilhamento: foto da página, véu Forest na base, logotipo (com o descritor) e título. Sai em JPEG. */
export async function renderOgImage(input: OgInput) {
  const jpeg = Buffer.from(await renderJpeg(input.title, input.photo), "base64");
  return new Response(new Uint8Array(jpeg), { headers: { "Content-Type": ogContentType } });
}

/**
 * Gera e converte uma vez por combinação de texto e foto. Com "use cache", o trabalho com
 * disco e sharp não impede a imagem de ser gerada no build. Devolve base64 (serializável).
 */
async function renderJpeg(title: string, photo?: PhotoName) {
  "use cache";
  const png = Buffer.from(await (await renderPng({ title, photo })).arrayBuffer());
  const jpeg = await sharp(png).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
  return jpeg.toString("base64");
}

async function renderPng({ title, photo = "heroLandscape" }: OgInput) {
  const name = photos[photo] ? photo : "heroLandscape";
  const image = await readFile(join(root, "public/images", photoFile[name]), "base64");

  // O Satori (que desenha a imagem) não entende `inset`: as camadas usam top/left com tamanho fixo.
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", position: "relative", backgroundColor: "#192A25" }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse só aceita <img> */}
        <img
          src={`data:image/jpeg;base64,${image}`}
          alt=""
          width={1200}
          height={630}
          style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            display: "flex",
            backgroundImage: "linear-gradient(to top, rgba(25,42,37,0.9) 0%, rgba(25,42,37,0.3) 45%, rgba(25,42,37,0.05) 70%, rgba(25,42,37,0.25) 100%)",
          }}
        />
        <div style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "56px 72px" }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse só aceita <img> */}
          <img src={`data:image/svg+xml;base64,${logo}`} alt="" width={224} height={67} />
          <div style={{ fontFamily: "Cormorant", fontSize: 84, lineHeight: 1.05, color: "#EDE9DF", maxWidth: 940 }}>{title}</div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Cormorant", data: serif, weight: 500, style: "normal" },
      ],
    },
  );
}
