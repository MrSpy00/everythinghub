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
  tagline: "M5StickS3 için kararlı Bruce dağıtımı — BLE/WiFi/RF düzeltmeleri ve BLE Death Attack",
  taglineEn: "Stable Bruce distribution for M5StickS3 — BLE/WiFi/RF fixes and BLE Death Attack",
  description:
    "M5StickS3 (ESP32-S3, 8 MB flash / 8 MB OPI PSRAM) için kaynak koddan derlenen Bruce v1.17 dağıtımı. Tek parça fabrika imajı, tek tıkla flashlanır.",
  descriptionEn:
    "Bruce v1.17 distribution built from source for M5StickS3 (ESP32-S3, 8 MB flash / 8 MB OPI PSRAM). Single factory image, one-click flash.",
  longDescription:
    "BruceEvolution, M5StickS3 donanımı için düzeltilmiş bir Bruce dağıtımıdır: BLE adres tipi koruması, GATT isim çözümleme, tek geçişli tarama, BLE Death Attack, saat/UTC düzeltmeleri, nRF24 kanal atlama ve kondansatörsüz modüllerde de çalışan nRF24 güç profili. Tüm imajlar 0x0 adresine yazılan birleşik (merged) fabrika imajlarıdır; ek dosya gerekmez.",
  longDescriptionEn:
    "BruceEvolution is a corrected Bruce distribution for M5StickS3: BLE address-type preservation, GATT name resolution, single-pass scanning, BLE Death Attack, clock/UTC fixes, nRF24 channel hopping and an nRF24 power profile that keeps working on modules without a decoupling capacitor. Every image is a merged factory image written at 0x0 — no extra files required.",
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
