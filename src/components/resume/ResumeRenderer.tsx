import { ResumeData, ResumeCustomization, TemplateId } from "@/types/resume";
import { AtlasTemplate } from "./templates/AtlasTemplate";
import { SterlingTemplate } from "./templates/SterlingTemplate";
import { FlagshipTemplate } from "./templates/FlagshipTemplate";
import { MonogramTemplate } from "./templates/MonogramTemplate";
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
import { resolveFont } from "@/lib/resumeFonts";
import { completeOrder, visibleData } from "@/lib/sections";
import { newTemplates } from "@/types/resume";
import { arrangeSections } from "./arrangeSections";

interface Props {
  data: ResumeData;
  templateId: TemplateId;
  customization?: ResumeCustomization;
  className?: string;
  id?: string;
}

const templates = {
  flagship: FlagshipTemplate,
  sterling: SterlingTemplate,
  atlas: AtlasTemplate,
  monogram: MonogramTemplate,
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

export const ResumeRenderer = ({ data, templateId, customization, className, id }: Props) => {
  // Templates are plain functions without hooks, so their output can be rearranged before it renders
  const template = templates[templateId] ?? ClassicTemplate;
  const style = customization && {
    ...customization,
    headingFont: resolveFont(customization.headingFont),
    bodyFont: resolveFont(customization.bodyFont),
  };

  return (
    <div className={`resume-paper ${className ?? ""}`} id={id}>
      {arrangeSections(template({ data: visibleData(data, customization?.hidden), customization: style }), completeOrder(customization?.order, data), !newTemplates.includes(templateId))}
    </div>
  );
};
