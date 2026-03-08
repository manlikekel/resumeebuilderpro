import { ResumeData } from "@/types/resume";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface Props {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

export const ResumeEditor = ({ data, onChange }: Props) => {
  const updatePersonal = (field: keyof ResumeData["personal"], value: string) => {
    onChange({
      ...data,
      personal: { ...data.personal, [field]: value }
    });
  };

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <h3 className="text-lg font-medium">Personal Information</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Full Name</Label>
            <Input 
              value={data.personal.name}
              onChange={(e) => updatePersonal("name", e.target.value)}
              className="bg-form-input border-border"
            />
          </div>
          <div className="space-y-2">
            <Label>Professional Title</Label>
            <Input 
              value={data.personal.title}
              onChange={(e) => updatePersonal("title", e.target.value)}
              className="bg-form-input border-border"
            />
          </div>
          <div className="space-y-2">
            <Label>Email</Label>
            <Input 
              type="email"
              value={data.personal.email}
              onChange={(e) => updatePersonal("email", e.target.value)}
              className="bg-form-input border-border"
            />
          </div>
          <div className="space-y-2">
            <Label>Phone</Label>
            <Input 
              value={data.personal.phone}
              onChange={(e) => updatePersonal("phone", e.target.value)}
              className="bg-form-input border-border"
            />
          </div>
          <div className="space-y-2">
            <Label>Location</Label>
            <Input 
              value={data.personal.location}
              onChange={(e) => updatePersonal("location", e.target.value)}
              className="bg-form-input border-border"
            />
          </div>
          <div className="space-y-2">
            <Label>LinkedIn</Label>
            <Input 
              value={data.personal.linkedin}
              onChange={(e) => updatePersonal("linkedin", e.target.value)}
              className="bg-form-input border-border"
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label>Professional Summary</Label>
          <Textarea 
            value={data.personal.summary}
            onChange={(e) => updatePersonal("summary", e.target.value)}
            className="bg-form-input border-border min-h-[100px]"
          />
        </div>
      </div>
      {/* Note: Full editor capabilities would go here (Experience, Education, etc) */}
      <p className="text-sm text-muted-foreground italic mt-4">
        More editing sections (Experience, Education, Skills) coming soon...
      </p>
    </div>
  );
};