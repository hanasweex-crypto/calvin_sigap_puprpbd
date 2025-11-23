import { useEffect, useRef, useState } from "react";
import Header from "@/components/Header";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

// Note: User will need to add their Mapbox token
const MAPBOX_TOKEN = "YOUR_MAPBOX_TOKEN_HERE";

const WebGIS = () => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [selectedProject, setSelectedProject] = useState<any>(null);

  const projects = [
    {
      id: 1,
      name: "Jalan Trans Papua",
      coordinates: [131.1244, -0.8614],
      progress: 65,
      status: "active",
      startDate: "01 Jan 2024",
      endDate: "31 Des 2024",
      budget: "Rp 150M",
      spent: "Rp 97.5M",
    },
    {
      id: 2,
      name: "Jembatan Sorong",
      coordinates: [131.2544, -0.8814],
      progress: 42,
      status: "active",
      startDate: "15 Feb 2024",
      endDate: "30 Nov 2024",
      budget: "Rp 85M",
      spent: "Rp 35.7M",
    },
    {
      id: 3,
      name: "Irigasi Prafi",
      coordinates: [134.0640, -0.8631],
      progress: 88,
      status: "active",
      startDate: "10 Jan 2024",
      endDate: "15 Okt 2024",
      budget: "Rp 45M",
      spent: "Rp 39.6M",
    },
  ];

  useEffect(() => {
    if (!mapContainer.current || map.current) return;

    // Check if token is set
    if (MAPBOX_TOKEN === "YOUR_MAPBOX_TOKEN_HERE") {
      console.warn("Please add your Mapbox token to use the map");
      return;
    }

    mapboxgl.accessToken = MAPBOX_TOKEN;

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/streets-v12",
      center: [132.5, -1.0],
      zoom: 8,
    });

    map.current.addControl(new mapboxgl.NavigationControl(), "top-right");

    // Add markers for main projects
    projects.forEach((project) => {
      const el = document.createElement("div");
      el.className = "marker";
      el.style.width = "30px";
      el.style.height = "30px";
      el.style.borderRadius = "50%";
      el.style.backgroundColor = project.status === "active" ? "#3b82f6" : "#10b981";
      el.style.border = "3px solid white";
      el.style.cursor = "pointer";
      el.style.boxShadow = "0 2px 8px rgba(0,0,0,0.3)";

      const marker = new mapboxgl.Marker(el)
        .setLngLat(project.coordinates as [number, number])
        .addTo(map.current!);

      el.addEventListener("click", () => {
        setSelectedProject(project);
        map.current?.flyTo({
          center: project.coordinates as [number, number],
          zoom: 12,
        });
      });
    });

    // Add markers for daily reports from localStorage
    try {
      const stored = localStorage.getItem("dailyReports");
      if (stored) {
        const reports: any[] = JSON.parse(stored);

        reports.forEach((report) => {
          if (typeof report.lat !== "number" || typeof report.lng !== "number") return;

          const el = document.createElement("div");
          el.className = "marker-daily-report";
          el.style.width = "18px";
          el.style.height = "18px";
          el.style.borderRadius = "9999px";
          el.style.backgroundColor = "#f97316"; // orange
          el.style.border = "2px solid white";
          el.style.cursor = "pointer";
          el.style.boxShadow = "0 2px 6px rgba(0,0,0,0.25)";

          const popupContent = document.createElement("div");
          popupContent.style.fontSize = "12px";
          popupContent.style.minWidth = "160px";
          popupContent.innerHTML = `
            <div style="font-weight:600;margin-bottom:4px;">Laporan Harian</div>
            <div style="margin-bottom:2px;">Proyek ID: ${report.projectId ?? "-"}</div>
            <div style="margin-bottom:2px;">Lat: ${report.lat.toFixed(5)}</div>
            <div>Lng: ${report.lng.toFixed(5)}</div>
          `;

          const popup = new mapboxgl.Popup({ offset: 16 }).setDOMContent(popupContent);

          const marker = new mapboxgl.Marker(el)
            .setLngLat([report.lng, report.lat])
            .setPopup(popup)
            .addTo(map.current!);

          el.addEventListener("click", () => {
            popup.addTo(map.current!);
          });
        });
      }
    } catch (err) {
      console.warn("Failed to load dailyReports from localStorage", err);
    }

    return () => {
      map.current?.remove();
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="container py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">WebGIS - Peta Proyek</h1>
          <p className="text-muted-foreground">
            Visualisasi lokasi dan status proyek secara real-time
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map */}
          <div className="lg:col-span-2">
            <Card className="shadow-card overflow-hidden">
              <CardContent className="p-0">
                {MAPBOX_TOKEN === "YOUR_MAPBOX_TOKEN_HERE" ? (
                  <div className="h-[600px] flex items-center justify-center bg-muted">
                    <div className="text-center p-8">
                      <h3 className="text-lg font-semibold mb-2">Mapbox Token Required</h3>
                      <p className="text-muted-foreground mb-4">
                        Silakan tambahkan Mapbox token Anda di file WebGIS.tsx
                      </p>
                      <Input
                        placeholder="Masukkan Mapbox Token"
                        className="max-w-md mx-auto"
                      />
                      <p className="text-sm text-muted-foreground mt-2">
                        Dapatkan token gratis di{" "}
                        <a
                          href="https://mapbox.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline"
                        >
                          mapbox.com
                        </a>
                      </p>
                    </div>
                  </div>
                ) : (
                  <div ref={mapContainer} className="h-[600px] w-full" />
                )}
              </CardContent>
            </Card>
          </div>

          {/* Project Details */}
          <div className="space-y-4">
            {selectedProject ? (
              <Card className="shadow-card">
                <CardContent className="p-6 space-y-4">
                  <div>
                    <h3 className="text-lg font-bold mb-2">{selectedProject.name}</h3>
                    <Badge variant={selectedProject.status === "active" ? "default" : "success" as const}>
                      {selectedProject.status === "active" ? "Aktif" : "Selesai"}
                    </Badge>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Progress Fisik</span>
                      <span className="text-sm font-bold text-primary">
                        {selectedProject.progress}%
                      </span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary transition-all"
                        style={{ width: `${selectedProject.progress}%` }}
                      />
                    </div>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Mulai</span>
                      <span className="font-medium">{selectedProject.startDate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Selesai</span>
                      <span className="font-medium">{selectedProject.endDate}</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Anggaran</span>
                      <span className="font-semibold">{selectedProject.budget}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Realisasi</span>
                      <span className="font-semibold text-success">{selectedProject.spent}</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <div className="text-sm text-muted-foreground mb-1">Koordinat</div>
                    <div className="text-xs font-mono bg-muted p-2 rounded">
                      {selectedProject.coordinates[1].toFixed(4)}, {selectedProject.coordinates[0].toFixed(4)}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="shadow-card">
                <CardContent className="p-6 text-center text-muted-foreground">
                  Klik marker pada peta untuk melihat detail proyek
                </CardContent>
              </Card>
            )}

            {/* Project List */}
            <Card className="shadow-card">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Daftar Proyek</h3>
                <div className="space-y-3">
                  {projects.map((project) => (
                    <button
                      key={project.id}
                      onClick={() => {
                        setSelectedProject(project);
                        map.current?.flyTo({
                          center: project.coordinates as [number, number],
                          zoom: 12,
                        });
                      }}
                      className="w-full text-left p-3 rounded-lg border hover:border-primary hover:bg-accent transition-colors"
                    >
                      <div className="font-medium text-sm mb-1">{project.name}</div>
                      <div className="text-xs text-muted-foreground">
                        Progress: {project.progress}%
                      </div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WebGIS;
