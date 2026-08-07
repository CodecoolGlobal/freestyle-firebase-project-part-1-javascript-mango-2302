import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const imagePath = path.join(__dirname, "characters.png");

const outputDirectory = path.join(__dirname, "../src/assets/characters");

const cols = 5;
const rows = 4;

// A cella alsó részéből ennyit vágunk le.
// Ha marad még felirat, növeld.
// Ha túl sokat vág le a karakterből, csökkentsd.
const labelCropRatio = 0.14;

const names = [
  "arthas",
  "jaina",
  "vaelen",
  "borin",
  "tharok",
  "morgath",
  "elyndra",
  "kael",
  "draven",
  "seraphina",
  "malakar",
  "rylen",
  "ashara",
  "zorin",
  "oriana",
  "grimnar",
  "bardric",
  "lyrien",
  "fenris",
  "velmora",
];

async function splitImage() {
  const metadata = await sharp(imagePath).metadata();

  const pieceWidth = Math.floor(metadata.width / cols);
  const pieceHeight = Math.floor(metadata.height / rows);

  const croppedHeight = Math.floor(pieceHeight * (1 - labelCropRatio));

  let index = 0;

  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < cols; column++) {
      const name = names[index];

      const outputPath = path.join(outputDirectory, `${name}.png`);

      await sharp(imagePath)
        .extract({
          left: column * pieceWidth,
          top: row * pieceHeight,
          width: pieceWidth,
          height: croppedHeight,
        })
        .toFile(outputPath);

      console.log(`Kész: ${name}.png`);

      index++;
    }
  }

  console.log("\nMind a 20 karakter elkészült.");
  console.log(`Mentési hely: ${outputDirectory}`);
}

splitImage().catch(console.error);
