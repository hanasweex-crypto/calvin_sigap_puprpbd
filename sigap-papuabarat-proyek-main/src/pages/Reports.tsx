import Header from "@/components/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, Camera, MapPin, Upload } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";

const Reports = () => {
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  const getLocation = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
          toast.success("Lokasi berhasil diambil!");
        },
        (error) => {
          toast.error("Gagal mengambil lokasi: " + error.message);
        }
      );
    } else {
      toast.error("Geolokasi tidak didukung oleh browser Anda");
    }
  };

  const handleSubmit = (period: string) => (e: React.FormEvent) => {
    e.preventDefault();

    if (period === "harian") {
      if (!selectedProject) {
        toast.error("Silakan pilih proyek terlebih dahulu");
        return;
      }

      if (!location) {
        toast.error("Silakan ambil lokasi terlebih dahulu");
        return;
      }

      try {
        const existing = localStorage.getItem("dailyReports");
        const parsed: any[] = existing ? JSON.parse(existing) : [];

        const newReport = {
          id: Date.now(),
          projectId: selectedProject,
          lat: location.lat,
          lng: location.lng,
          createdAt: new Date().toISOString(),
        };

        parsed.push(newReport);
        localStorage.setItem("dailyReports", JSON.stringify(parsed));
      } catch (error) {
        toast.error("Gagal menyimpan lokasi laporan harian");
        return;
      }
    }

    toast.success(`Laporan ${period} berhasil disimpan!`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <section className="container py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Laporan Kemajuan Pekerjaan</h1>
          <p className="text-muted-foreground">Input laporan harian, mingguan, dan bulanan</p>
        </div>

        <Tabs defaultValue="daily" className="space-y-6">
          <TabsList className="grid w-full md:w-[600px] grid-cols-3">
            <TabsTrigger value="daily">Harian</TabsTrigger>
            <TabsTrigger value="weekly">Mingguan</TabsTrigger>
            <TabsTrigger value="monthly">Bulanan</TabsTrigger>
          </TabsList>

          {/* Daily Report */}
          <TabsContent value="daily">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Laporan Harian</CardTitle>
                <CardDescription>
                  Input progress pekerjaan harian dengan foto dan lokasi
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit("harian")} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="project">Proyek</Label>
                      <Select value={selectedProject ?? undefined} onValueChange={setSelectedProject}>
                        <SelectTrigger>
                          <SelectValue placeholder="Pilih proyek" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">Jalan Trans Papua</SelectItem>
                          <SelectItem value="2">Jembatan Sorong</SelectItem>
                          <SelectItem value="3">Irigasi Prafi</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="date">Tanggal</Label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input type="date" className="pl-10" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="progress">Progress Fisik (%)</Label>
                    <Input 
                      type="number" 
                      min="0" 
                      max="100" 
                      placeholder="Masukkan persentase progress"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Deskripsi Pekerjaan</Label>
                    <Textarea 
                      placeholder="Jelaskan pekerjaan yang dilakukan hari ini..."
                      rows={4}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="photo">Foto Dokumentasi</Label>
                    <div className="flex gap-2">
                      <Input type="file" accept="image/*" capture="environment" className="flex-1" />
                      <Button type="button" variant="outline" size="icon">
                        <Camera className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Koordinat Lokasi</Label>
                    <div className="flex gap-2">
                      <Input 
                        placeholder="Latitude, Longitude"
                        value={location ? `${location.lat.toFixed(6)}, ${location.lng.toFixed(6)}` : ""}
                        readOnly
                        className="flex-1"
                      />
                      <Button type="button" variant="outline" onClick={getLocation}>
                        <MapPin className="h-4 w-4 mr-2" />
                        Ambil Lokasi
                      </Button>
                    </div>
                  </div>

                  <Button type="submit" className="w-full">
                    <Upload className="h-4 w-4 mr-2" />
                    Simpan Laporan Harian
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Weekly Report */}
          <TabsContent value="weekly">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Laporan Mingguan</CardTitle>
                <CardDescription>
                  Ringkasan progress pekerjaan selama satu minggu
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit("mingguan")} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="project">Proyek</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Pilih proyek" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">Jalan Trans Papua</SelectItem>
                          <SelectItem value="2">Jembatan Sorong</SelectItem>
                          <SelectItem value="3">Irigasi Prafi</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="week">Minggu Ke</Label>
                      <Input type="number" min="1" placeholder="Contoh: 12" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Tanggal Mulai</Label>
                      <Input type="date" />
                    </div>
                    <div className="space-y-2">
                      <Label>Tanggal Selesai</Label>
                      <Input type="date" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Progress Fisik (%)</Label>
                      <Input type="number" min="0" max="100" />
                    </div>
                    <div className="space-y-2">
                      <Label>Realisasi Keuangan (Rp)</Label>
                      <Input type="text" placeholder="Contoh: 50.000.000" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Ringkasan Pekerjaan</Label>
                    <Textarea 
                      placeholder="Jelaskan pekerjaan yang diselesaikan minggu ini..."
                      rows={5}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Kendala & Solusi</Label>
                    <Textarea 
                      placeholder="Jelaskan kendala yang dihadapi dan solusi yang dilakukan..."
                      rows={3}
                    />
                  </div>

                  <Button type="submit" className="w-full">
                    <Upload className="h-4 w-4 mr-2" />
                    Simpan Laporan Mingguan
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Monthly Report */}
          <TabsContent value="monthly">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Laporan Bulanan</CardTitle>
                <CardDescription>
                  Laporan komprehensif perkembangan proyek dalam satu bulan
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit("bulanan")} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Proyek</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Pilih proyek" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">Jalan Trans Papua</SelectItem>
                          <SelectItem value="2">Jembatan Sorong</SelectItem>
                          <SelectItem value="3">Irigasi Prafi</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Bulan / Tahun</Label>
                      <Input type="month" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label>Progress Fisik Total (%)</Label>
                      <Input type="number" min="0" max="100" />
                    </div>
                    <div className="space-y-2">
                      <Label>Realisasi Keuangan (Rp)</Label>
                      <Input type="text" placeholder="Total realisasi" />
                    </div>
                    <div className="space-y-2">
                      <Label>Deviasi (%)</Label>
                      <Input type="number" placeholder="+/- deviasi" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Ringkasan Eksekutif</Label>
                    <Textarea 
                      placeholder="Ringkasan pencapaian bulan ini..."
                      rows={4}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Analisis Progress & Kurva S</Label>
                    <Textarea 
                      placeholder="Analisis perbanding rencana vs aktual..."
                      rows={3}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Rencana Bulan Depan</Label>
                    <Textarea 
                      placeholder="Target dan rencana untuk bulan berikutnya..."
                      rows={3}
                    />
                  </div>

                  <Button type="submit" className="w-full">
                    <Upload className="h-4 w-4 mr-2" />
                    Simpan Laporan Bulanan
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </section>
    </div>
  );
};

export default Reports;
