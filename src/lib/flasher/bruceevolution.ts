import type { FirmwareProfile } from "./types";

/**
 * BruceEvolution — M5StickS3 (ESP32-S3-PICO-1-N8R8) firmware.
 *
 * Assets are published under *stable* names, so the catalog can point at
 * `releases/latest/download/<asset>` and always serve the newest build with no
 * API call, no redeploy and no version bump in this file. Publishing a new
 * GitHub release is enough to update the flasher.
 */
const LATEST = "https://github.com/MrSpy00/BruceEvolution/releases/latest/download";

export const BRUCE_EVOLUTION_PROFILE: FirmwareProfile = {
  id: "bruceevolution",
  name: "BruceEvolution (M5StickS3)",
  tagline: "M5StickS3 için kararlı Bruce dağıtımı — BLE isimlendirme, saat/UTC ve nRF24 kararlılık yamaları",
  taglineEn: "Stable Bruce distribution for M5StickS3 — BLE resolution, clock/UTC and nRF24 fixes",
  description:
    "M5StickS3 (ESP32-S3, 8 MB flash / 8 MB OPI PSRAM) için kaynak koddan derlenen Bruce v1.17 dağıtımı. GitHub Releases API üzerinden daima son sürümü otomatik çeker.",
  descriptionEn:
    "Bruce v1.17 distribution built from source for M5StickS3 (ESP32-S3, 8 MB flash / 8 MB OPI PSRAM). Automatically syncs the latest GitHub release.",
  longDescription:
    "BruceEvolution, M5StickS3 donanımı için geliştirilmiş bir Bruce dağıtımıdır: BLE adres tipi koruması, Apple/Samsung/GATT isim çözümleme ve oturum önbelleği, canlı tarama sayaçları, saat/UTC/NTP düzeltmeleri ve kondansatörsüz nRF24L01+PA+LNA modülleri için düşük SPI hızlı kararlılık profili içerir. Tek parça birleşik (merged) imaj olarak 0x0 adresine yazılır.",
  longDescriptionEn:
    "BruceEvolution is an enhanced Bruce distribution for M5StickS3: BLE address-type preservation, Apple/Samsung/GATT identity resolution & session cache, live scan countdowns, clock/UTC/NTP fixes, and low-SPI/low-sag stability profiles for nRF24L01+PA+LNA modules without capacitors. Every image is a single merged binary flashed at 0x0.",
  category: "security-mesh",
  supportedChips: ["ESP32-S3"],
  stars: "—",
  badge: "Son sürüm otomatik",
  badgeEn: "Always latest",
  author: "MrSpy00 / aegisSoft",
  websiteUrl: "https://www.everythinghub.com.tr/tools/aegisflasher",
  githubUrl: "https://github.com/MrSpy00/BruceEvolution",
  // Single docs entry: the docs/ tree on GitHub, where every guide lives.
  documentationUrl: "https://github.com/MrSpy00/BruceEvolution/tree/main/docs",
  license: "AGPL-3.0",
  latestVersion: "latest",
  availableVersions: ["latest"],
  recommendedBaud: 921600,
  eraseBeforeFlash: true,
  builds: {
    latest: [
      {
        chip: "ESP32-S3",
        version: "latest",
        description: "M5StickS3 — tam sürüm (tüm özellikler)",
        descriptionEn: "M5StickS3 — full build (all features)",
        minFlashSize: "8MB",
        parts: [
          {
            path: `${LATEST}/BruceEvolution-m5stack-sticks3.bin`,
            offset: 0x0,
            name: "BruceEvolution M5StickS3 (full)",
          },
        ],
      },
      {
        chip: "ESP32-S3",
        version: "latest",
        description: "M5StickS3 — lite sürüm (M5Launcher uyumlu, küçük)",
        descriptionEn: "M5StickS3 — lite build (M5Launcher friendly, smaller)",
        minFlashSize: "8MB",
        parts: [
          {
            path: `${LATEST}/BruceEvolution-m5stack-sticks3-lite.bin`,
            offset: 0x0,
            name: "BruceEvolution M5StickS3 (lite)",
          },
        ],
      },
    ],
  },
};
