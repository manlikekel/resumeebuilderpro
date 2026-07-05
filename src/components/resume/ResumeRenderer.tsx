import { ResumeData, ResumeCustomization, TemplateId } from "@/types/resume";
import { ClassicTemplate } from "./templates/ClassicTemplate";
import { ModernTemplate } from "./templates/ModernTemplate";
import { CreativeTemplate } from "./templates/CreativeTemplate";
import { MinimalTemplate } from "./templates/MinimalTemplate";
import { ExecutiveTemplate } from "./templates/ExecutiveTemplate";
import { ProfessionalTemplate } from "./templates/ProfessionalTemplate";
import { ElegantTemplate } from "./templates/ElegantTemplate";
import { TechTemplate } from "./templates/TechTemplate";
import { BoldTemplate } from "./templates/BoldTemplate";
import { CompactTemplate } from "./templates/CompactTemplate";
import { ArtisticTemplate } from "./templates/ArtisticTemplate";
import { AcademicTemplate } from "./templates/AcademicTemplate";
import { GradientTemplate } from "./templates/GradientTemplate";
import { RetroTemplate } from "./templates/RetroTemplate";
import { NordicTemplate } from "./templates/NordicTemplate";
import { InfographicTemplate } from "./templates/InfographicTemplate";

interface Props {
  data: ResumeData;
  templateId: TemplateId;
  customization?: ResumeCustomization;
  className?: string;
  id?: string;
}

export const ResumeRenderer = ({ data, templateId, customization, className, id }: Props) => {
  const templates = {
    classic: ClassicTemplate,
    modern: ModernTemplate,
    creative: CreativeTemplate,
    minimal: MinimalTemplate,
    executive: ExecutiveTemplate,
    professional: ProfessionalTemplate,
    elegant: ElegantTemplate,
    tech: TechTemplate,
    bold: BoldTemplate,
    compact: CompactTemplate,
    artistic: ArtisticTemplate,
    academic: AcademicTemplate,
    gradient: GradientTemplate,
    retro: RetroTemplate,
    nordic: NordicTemplate,
    infographic: InfographicTemplate,
  };

  const TemplateComponent = templates[templateId];

  return (
    <div className={className} id={id}>
      <TemplateComponent data={data} customization={customization} />
    </div>
  );
};
