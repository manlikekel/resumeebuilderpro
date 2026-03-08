import { ResumeData, TemplateId } from "@/types/resume";
import { ClassicTemplate } from "./templates/ClassicTemplate";
import { ModernTemplate } from "./templates/ModernTemplate";
import { CreativeTemplate } from "./templates/CreativeTemplate";
import { MinimalTemplate } from "./templates/MinimalTemplate";
import { ExecutiveTemplate } from "./templates/ExecutiveTemplate";

interface Props {
  data: ResumeData;
  templateId: TemplateId;
  className?: string;
}

export const ResumeRenderer = ({ data, templateId, className }: Props) => {
  const templates = {
    classic: ClassicTemplate,
    modern: ModernTemplate,
    creative: CreativeTemplate,
    minimal: MinimalTemplate,
    executive: ExecutiveTemplate,
  };

  const TemplateComponent = templates[templateId];

  return (
    <div className={className} id="resume-preview">
      <TemplateComponent data={data} />
    </div>
  );
};