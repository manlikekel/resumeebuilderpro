import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { templateNames, templateDescriptions, TemplateId, defaultResumeData } from "@/types/resume";
import { ResumeRenderer } from "@/components/resume/ResumeRenderer";
import { ArrowRight, FileText, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroImage from "@/assets/hero-resume.jpg";

const Index = () => {
  const navigate = useNavigate();
  const templates: TemplateId[] = ["classic", "modern", "creative", "minimal", "executive", "professional", "elegant", "tech", "bold", "compact", "artistic", "academic", "gradient", "retro", "nordic", "infographic"];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative bg-gradient-primary overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Resume Builder" className="w-full h-full object-cover opacity-20" />
        </div>
        <div className="relative container mx-auto px-6 py-24 text-center text-white">
          <h1 className="text-5xl font-bold mb-6">Build Your Perfect Resume</h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Create professional resumes with beautiful templates. Export to PDF in seconds.
          </p>
          <div className="flex justify-center gap-4 items-center text-sm opacity-80">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              <span>15 Premium Templates</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4" />
              <span>Instant PDF Export</span>
            </div>
          </div>
        </div>
      </div>

      {/* Templates Gallery */}
      <div className="container mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Choose Your Template</h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Select from professionally designed templates that make you stand out
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {templates.map((templateId) => (
            <Card key={templateId} className="group hover:shadow-glow transition-all duration-300 bg-card border-border">
              <CardContent className="p-6">
                <div className="mb-4 rounded-lg overflow-hidden shadow-sm" style={{ height: "280px", position: "relative", background: "white" }}>
                  <div style={{ transform: "scale(0.25)", transformOrigin: "top left", width: "794px", height: "1123px", pointerEvents: "none" }}>
                    <ResumeRenderer
                      data={defaultResumeData}
                      templateId={templateId}
                    />
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{templateNames[templateId]}</h3>
                <p className="text-sm text-muted-foreground mb-4">{templateDescriptions[templateId]}</p>
                <Button 
                  onClick={() => navigate(`/builder?template=${templateId}`)}
                  className="w-full group-hover:bg-gradient-primary transition-all"
                >
                  Use Template
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Index;