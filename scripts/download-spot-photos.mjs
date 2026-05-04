import { createWriteStream, existsSync } from "node:fs";
import { mkdir } from "node:fs/promises";
import { pipeline } from "node:stream/promises";

const spots = [
  { file: "clarke-quay.jpg", title: "Clarke Quay", query: "Clarke Quay Singapore" },
  { file: "chinatown.jpg", title: "Chinatown, Singapore", query: "Chinatown Singapore" },
  { file: "gardens-by-the-bay.jpg", title: "Gardens by the Bay", query: "Gardens by the Bay Singapore" },
  { file: "marina-bay.jpg", title: "Marina Bay Sands", query: "Marina Bay Sands Singapore" },
  { file: "lau-pa-sat.jpg", title: "Lau Pa Sat", query: "Lau Pa Sat Singapore" },
  { file: "singapore-zoo.jpg", title: "Singapore Zoo", query: "Singapore Zoo" },
  { file: "river-wonders.jpg", title: "River Wonders", query: "River Wonders Singapore" },
  { file: "bird-paradise.jpg", title: "Bird Paradise", query: "Bird Paradise Singapore" },
  { file: "night-safari.jpg", title: "Night Safari, Singapore", query: "Night Safari Singapore" },
  { file: "universal-studios.jpg", title: "Universal Studios Singapore", query: "Universal Studios Singapore" },
  { file: "sea-aquarium.jpg", title: "Marine Life Park", query: "S.E.A. Aquarium Singapore" },
  { file: "singapore-cable-car.jpg", title: "Singapore Cable Car", query: "Singapore Cable Car Sentosa" },
  { file: "siloso-beach.jpg", title: "Siloso Beach", query: "Siloso Beach Sentosa" },
  { file: "wings-of-time.jpg", title: "Songs of the Sea", query: "Songs of the Sea Sentosa" },
  { file: "imm-outlet.jpg", title: "IMM (Singapore)", query: "IMM outlet mall Singapore" },
  { file: "jurong-lake-gardens.jpg", title: "Jurong Lake Gardens", query: "Jurong Lake Gardens Singapore" },
  { file: "orchard-road.jpg", title: "Orchard Road", query: "Orchard Road Singapore" },
  { file: "clarke-quay-nightlife.jpg", title: "Clarke Quay", query: "Clarke Quay Singapore night" },
  { file: "marina-bay-sands.jpg", title: "Marina Bay Sands", query: "Marina Bay Sands Singapore" },
  { file: "helix-bridge.jpg", title: "The Helix Bridge", query: "Helix Bridge Singapore" },
  { file: "merlion-park.jpg", title: "Merlion Park", query: "Merlion Park Singapore" },
  { file: "bugis-street.jpg", title: "Bugis", query: "Bugis Street Singapore" },
  { file: "haji-lane.jpg", title: "Kampong Glam", query: "Haji Lane Singapore" },
];

const headers = {
  "User-Agent": "singapore-navigator/1.0 (local travel planner)",
};

const api = async (url) => {
  const response = await fetch(url, { headers });
  if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
  return response.json();
};

const pageImage = async (title) => {
  const url = new URL("https://en.wikipedia.org/w/api.php");
  url.search = new URLSearchParams({
    action: "query",
    format: "json",
    prop: "pageimages",
    piprop: "thumbnail",
    pithumbsize: "1200",
    redirects: "1",
    titles: title,
  });
  const data = await api(url);
  const page = Object.values(data.query?.pages ?? {})[0];
  return page?.thumbnail?.source;
};

const commonsImage = async (query) => {
  const url = new URL("https://commons.wikimedia.org/w/api.php");
  url.search = new URLSearchParams({
    action: "query",
    format: "json",
    generator: "search",
    gsrnamespace: "6",
    gsrlimit: "1",
    gsrsearch: query,
    prop: "imageinfo",
    iiprop: "url",
    iiurlwidth: "1200",
  });
  const data = await api(url);
  const page = Object.values(data.query?.pages ?? {})[0];
  return page?.imageinfo?.[0]?.thumburl ?? page?.imageinfo?.[0]?.url;
};

const download = async (url, file) => {
  const response = await fetch(url, { headers });
  if (response.status === 429) {
    await new Promise((resolve) => setTimeout(resolve, 5000));
    return download(url, file);
  }
  if (!response.ok || !response.body) throw new Error(`${response.status} ${response.statusText}`);
  await pipeline(response.body, createWriteStream(`public/photos/${file}`));
};

await mkdir("public/photos", { recursive: true });

for (const spot of spots) {
  if (existsSync(`public/photos/${spot.file}`)) {
    console.log(`${spot.file} exists`);
    continue;
  }
  const url = (await pageImage(spot.title)) ?? (await commonsImage(spot.query));
  if (!url) throw new Error(`No photo found for ${spot.query}`);
  await download(url, spot.file);
  console.log(`${spot.file} <- ${url}`);
  await new Promise((resolve) => setTimeout(resolve, 750));
}
