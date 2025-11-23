import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Calendar, MapPin, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

interface ProjectCardProps {
  id: string;
  name: string;
  location: string;
  progress: number;
  startDate: string;
  endDate: string;
  status: "active" | "completed" | "delayed";
  budget: string;
  spent: string;
}

const ProjectCard = ({
  id,
  name,
  location,
  progress,
  startDate,
  endDate,
  status,
  budget,
  spent,
}: ProjectCardProps) => {
  const statusVariant: Record<typeof status, "default" | "success" | "destructive"> = {
    active: "default",
    completed: "success",
    delayed: "destructive",
  };

  const statusLabel = {
    active: "Aktif",
    completed: "Selesai",
    delayed: "Terlambat",
  };

  return (
    <Link to={`/projects/${id}`}>
      <Card className="shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-1">
        <CardHeader>
          <div className="flex items-start justify-between">
            <CardTitle className="text-lg">{name}</CardTitle>
            <Badge variant={statusVariant[status]}>{statusLabel[status]}</Badge>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            {location}
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Progress Fisik</span>
              <span className="text-sm font-bold text-primary">{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="space-y-1">
              <div className="flex items-center gap-1 text-muted-foreground">
                <Calendar className="h-3 w-3" />
                <span>Mulai</span>
              </div>
              <p className="font-medium">{startDate}</p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-1 text-muted-foreground">
                <Calendar className="h-3 w-3" />
                <span>Selesai</span>
              </div>
              <p className="font-medium">{endDate}</p>
            </div>
          </div>

          <div className="pt-4 border-t">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Anggaran</span>
              <span className="font-semibold">{budget}</span>
            </div>
            <div className="flex items-center justify-between text-sm mt-1">
              <span className="text-muted-foreground">Realisasi</span>
              <span className="font-semibold text-success">{spent}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default ProjectCard;
