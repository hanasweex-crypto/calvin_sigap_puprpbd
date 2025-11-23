import Header from "@/components/Header";
import ProjectCard from "@/components/ProjectCard";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      id: "1",
      name: "Pembangunan Jalan Trans Papua",
      location: "Sorong - Manokwari",
      progress: 65,
      startDate: "01 Jan 2024",
      endDate: "31 Des 2024",
      status: "active" as const,
      budget: "Rp 150M",
      spent: "Rp 97.5M",
    },
    {
      id: "2",
      name: "Jembatan Sorong Kota",
      location: "Sorong, Papua Barat",
      progress: 42,
      startDate: "15 Feb 2024",
      endDate: "30 Nov 2024",
      status: "active" as const,
      budget: "Rp 85M",
      spent: "Rp 35.7M",
    },
    {
      id: "3",
      name: "Irigasi Prafi",
      location: "Manokwari",
      progress: 88,
      startDate: "10 Jan 2024",
      endDate: "15 Okt 2024",
      status: "active" as const,
      budget: "Rp 45M",
      spent: "Rp 39.6M",
    },
    {
      id: "4",
      name: "Bendungan Air Bersih Sorong",
      location: "Sorong",
      progress: 100,
      startDate: "05 Jan 2024",
      endDate: "30 Sep 2024",
      status: "completed" as const,
      budget: "Rp 120M",
      spent: "Rp 118M",
    },
    {
      id: "5",
      name: "Drainase Kota Manokwari",
      location: "Manokwari",
      progress: 28,
      startDate: "20 Mar 2024",
      endDate: "20 Jun 2024",
      status: "delayed" as const,
      budget: "Rp 32M",
      spent: "Rp 9M",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <section className="container py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Daftar Proyek</h1>
          <p className="text-muted-foreground">Kelola dan monitor semua proyek PUPR Papua Barat</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Cari proyek..." 
              className="pl-10"
            />
          </div>
          <Select defaultValue="all">
            <SelectTrigger className="w-full md:w-[200px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Status</SelectItem>
              <SelectItem value="active">Aktif</SelectItem>
              <SelectItem value="completed">Selesai</SelectItem>
              <SelectItem value="delayed">Terlambat</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Projects;
