"use client";
// VillageMap.tsx – Next.js (app router) page/component for Desa Sungai Belidak
// Install deps: npm i react-leaflet leaflet qrcode.react
// Make sure Tailwind is configured.

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import "leaflet/dist/leaflet.css";
import L from "leaflet"; // Import Leaflet for L.icon

// Dynamically import Leaflet components to avoid SSR issues
const MapContainer = dynamic(() => import("react-leaflet").then(m => m.MapContainer), { ssr: false });
const TileLayer = dynamic(() => import("react-leaflet").then(m => m.TileLayer), { ssr: false });
const Marker = dynamic(() => import("react-leaflet").then(m => m.Marker), { ssr: false });
const Popup = dynamic(() => import("react-leaflet").then(m => m.Popup), { ssr: false });

// Point data type
export type VillagePoint = {
  id: string;
  name: string;
  type: "Fasilitas Pendidikan" | "Fasilitas Kesehatan" | "Fasilitas Desa" | "Fasilitas Keagamaan" | "Warung Makan" | "Toko Sembako" | "Toko Bangunan";
  position: [number, number]; // [lat, lng]
  url?: string; // optional URL for more info (encoded in QR)
  description: string; // description of the point
  street: string; // street name or address
  imageUrl?: string; // optional image URL for building
};

// Seed data for Desa Sungai Belidak
const initialPoints: VillagePoint[] = [
  {
    id: "wm1",
    name: "Warung Makan Bu Aminah",
    type: "Warung Makan",
    position: [-0.078, 109.222],
    url: "https://sungaibelidak.desakkr.id/umkm/warung-bu-aminah",
    description: "A local eatery offering traditional Kalimantan dishes like soto banjar and grilled fish, popular among residents for affordable meals and a community gathering spot.",
    street: "Jalan Raya Desa",
    imageUrl: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4", // Placeholder: generic restaurant
  },
  {
    id: "fd1",
    name: "Kantor Desa Sungai Belidak",
    type: "Fasilitas Desa",
    position: [-0.07694167322724466, 109.2226811682294],
    url: "https://maps.app.goo.gl/PTHmT42RbUzeZDch8",
    description: "The administrative center of Desa Sungai Belidak, hosting village governance activities, musyawarah desa, and community services.",
    street: "Jalan Desa Utama",
    imageUrl: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2", // Placeholder: generic office
  },
  {
    id: "fk1",
    name: "Wisata Religi Darul Fikri",
    type: "Fasilitas Keagamaan",
    position: [-0.077, 109.2235],
    url: "https://suarakalbar.co.id/wisata-darul-fikri",
    description: "A religious tourism site and pondok pesantren, open daily from 08:00 to 17:00 WIB with a Rp5,000 entry fee. Features scenic photo spots and preserves local cultural traditions, surrounded by rice fields.",
    street: "Jalan Darul Fikri",
    imageUrl: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f", // Placeholder: generic cultural site
  },
  {
    id: "fk2",
    name: "Masjid Al-Hidayah",
    type: "Fasilitas Keagamaan",
    position: [-0.0775, 109.2230],
    url: "https://maps.app.goo.gl/XUeqFnQ5WBTKMJm98",
    description: "A central mosque in Desa Sungai Belidak, serving as a place of worship and community gatherings for religious and social events.",
    street: "Jalan Masjid",
    imageUrl: "https://images.unsplash.com/photo-1614962773444-8b58f0d6c7a4", // Placeholder: generic mosque
  },
  {
    id: "fp1",
    name: "Perpustakaan SD Negeri 06",
    type: "Fasilitas Pendidikan",
    position: [-0.077005302817924, 109.22276838041522],
    url: "https://maps.app.goo.gl/SJjo3wxgWpun9buz6",
    description: "A school library at SD Negeri 06, providing educational resources and fostering learning for students in Desa Sungai Belidak.",
    street: "Jalan Sekolah",
    imageUrl: "https://images.unsplash.com/photo-1521587760476-6c30a4ab89de", // Placeholder: generic library
  },
  {
    id: "fd2",
    name: "Pos Evakuasi Banjir",
    type: "Fasilitas Desa",
    position: [-0.0765, 109.223],
    url: "https://sungaibelidak.desakkr.id/evakuasi/banjir",
    description: "A designated flood evacuation point, critical for Sungai Belidak’s safety due to its proximity to rivers and flood-prone areas in Kubu Raya.",
    street: "Jalan Evakuasi",
    imageUrl: "https://images.unsplash.com/photo-1595475038784-b2c6c0fb3b0f", // Placeholder: generic community center
  },
  {
    id: "fk3",
    name: "Puskesmas Sungai Belidak",
    type: "Fasilitas Kesehatan",
    position: [-0.0772, 109.2225],
    description: "A local health center providing medical services and healthcare support to the residents of Desa Sungai Belidak.",
    street: "Jalan Kesehatan",
    imageUrl: "https://images.unsplash.com/photo-1516575150278-77136b789ca8", // Placeholder: generic health center
  },
  {
    id: "ts1",
    name: "Toko Sembako Pak Joko",
    type: "Toko Sembako",
    position: [-0.0773, 109.2228],
    description: "A store supplying daily essentials like rice, oil, and household goods, serving the community’s basic needs.",
    street: "Jalan Pasar",
    imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c", // Placeholder: generic store
  },
  {
    id: "tb1",
    name: "Toko Bangunan Budi Jaya",
    type: "Toko Bangunan",
    position: [-0.0774, 109.2226],
    description: "A store offering construction materials such as cement, bricks, and tools for building projects in Desa Sungai Belidak.",
    street: "Jalan Bangunan",
    imageUrl: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2", // Placeholder: generic building supply store
  },
];

// Icon colors by type (Tailwind classes)
const typeStyles: Record<VillagePoint["type"], string> = {
  "Fasilitas Pendidikan": "bg-blue-500",
  "Fasilitas Kesehatan": "bg-green-500",
  "Fasilitas Desa": "bg-purple-500",
  "Fasilitas Keagamaan": "bg-teal-500",
  "Warung Makan": "bg-red-500",
  "Toko Sembako": "bg-orange-500",
  "Toko Bangunan": "bg-gray-500",
};

/**
 * Convert Tailwind HEX color to Leaflet marker icon (simple circle SVG as Data URI).
 * For production, consider custom Leaflet Icon instead.
 */
const makeIcon = (hex: string) => {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><circle cx='16' cy='16' r='12' fill='${hex}' stroke='white' stroke-width='2'/></svg>`;
  return L.icon({
    iconUrl: `data:image/svg+xml;base64,${btoa(svg)}`,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  });
};

function getHex(colorClass: string): string {
  // Map of Tailwind class to hex
  const map: Record<string, string> = {
    "bg-blue-500": "#3b82f6",
    "bg-green-500": "#22c55e",
    "bg-purple-500": "#8b5cf6",
    "bg-teal-500": "#14b8a6",
    "bg-red-500": "#ef4444",
    "bg-orange-500": "#f97316",
    "bg-gray-500": "#6b7280",
  };
  return map[colorClass] ?? "#000";
}

export default function VillageMap() {
  const [points, setPoints] = useState<VillagePoint[]>(initialPoints);

  // Example handler to add new point (could be connected to a form)
  const addPoint = (p: VillagePoint) => setPoints(prev => [...prev, p]);

  // Check if window is defined to avoid SSR issues
  if (typeof window === "undefined") {
    return <div className="w-full h-screen flex items-center justify-center">Loading map...</div>;
  }

  return (
    <div className="w-full h-screen flex flex-col" role="region" aria-label="Interactive map of Desa Sungai Belidak">
      <header className="p-4 bg-stone-800 text-white text-xl font-semibold shadow-lg">
        Peta Interaktif Desa Sungai Belidak
      </header>
      <MapContainer
        center={[-0.07725, 109.22275]}
        zoom={15}
        scrollWheelZoom={true}
        className="flex-1"
        aria-label="Map showing key locations in Desa Sungai Belidak"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        {points.map((pt) => (
          <Marker
            key={pt.id}
            position={pt.position}
            icon={makeIcon(getHex(typeStyles[pt.type]))}
          >
            <Popup>
              <div className="text-center max-w-[200px]">
                <h3 className="font-bold mb-1">{pt.name}</h3>
                <span className={`text-sm mb-2 inline-block px-2 py-1 rounded text-white ${typeStyles[pt.type]}`}>
                  {pt.type}
                </span>
                <p className="text-sm mb-2"><strong>Alamat:</strong> {pt.street}</p>
                <p className="text-sm mb-2">{pt.description}</p>
                {pt.imageUrl && (
                  <img
                    src={pt.imageUrl}
                    alt={`Gambar ${pt.name}`}
                    className="w-full h-auto mb-2 rounded"
                    style={{ maxHeight: "100px", objectFit: "cover" }}
                  />
                )}
                {pt.url && (
                  <div className="mt-2 flex flex-col items-center">
                    <QRCodeSVG value={pt.url} size={128} />
                    <a
                      href={pt.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 text-blue-600 underline"
                    >
                      Info lengkap
                    </a>
                  </div>
                )}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
      {/* Footer legend */}
      <div
        className="bg-white shadow-md p-2 flex gap-4 text-sm overflow-x-auto"
        role="region"
        aria-label="Legend for map markers"
      >
        {Object.entries(typeStyles).map(([type, cls]) => (
          <div key={type} className="flex items-center gap-1">
            <span className={`inline-block w-3 h-3 rounded-full ${cls}`} aria-hidden="true"></span>
            <span>{type}</span>
          </div>
        ))}
      </div>
    </div>
  );
}