import Header from "@/components/Header";
import StatCard from "@/components/StatCard";
import ProjectCard from "@/components/ProjectCard";
import SCurveChart from "@/components/SCurveChart";
import { Building2, CheckCircle2, Clock, TrendingUp } from "lucide-react";
import heroImage from "@/assets/hero-construction.jpg";

const Index = () => {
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
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative h-[400px] overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="Construction" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-success/80" />
        </div>
        <div className="relative container h-full flex flex-col justify-center text-primary-foreground">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Sistem Informasi Pengawasan Proyek
          </h1>
          <p className="text-xl md:text-2xl font-light max-w-2xl">
            PUPR Papua Barat Daya - Monitoring Real-Time Progress Pembangunan
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container -mt-16 relative z-10 mb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Proyek"
            value="24"
            icon={Building2}
            variant="primary"
          />
          <StatCard
            title="Proyek Aktif"
            value="18"
            icon={Clock}
            variant="default"
          />
          <StatCard
            title="Selesai"
            value="6"
            icon={CheckCircle2}
            variant="success"
          />
          <StatCard
            title="Rata-rata Progress"
            value="67%"
            icon={TrendingUp}
            trend="+5% dari bulan lalu"
            variant="default"
          />
        </div>
      </section>

      {/* S-Curve Section */}
      <section className="container mb-12">
        <SCurveChart />
      </section>

      {/* Projects Section */}
      <section className="container mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Proyek Terbaru</h2>
          <a href="/projects" className="text-primary hover:underline">
            Lihat Semua →
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Index;
