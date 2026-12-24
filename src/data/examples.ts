import { ResumeCustomization, ResumeData } from "@/types/resume";
import { normalizeResume } from "@/lib/normalizeResume";

/** Invented people, employers and details, shown only in previews or when someone asks for an example. */
export interface Example { id: string; label: string; data: ResumeData; customization?: Partial<ResumeCustomization> }

const bullets = (...lines: string[]) => lines.map((l) => `• ${l}`).join("\n");
const skills = (group: string, ...names: string[]) => names.map((name) => ({ id: `${group}-${name}`, name, category: group, level: 4 }));

export const examples: Example[] = [
  {
    id: "engineer",
    label: "Aircraft engineer",
    data: normalizeResume({
      personal: {
        name: "Amina Bello", title: "Licensed Aircraft Maintenance Engineer", email: "amina.bello@example.com", phone: "+234 800 000 0000",
        location: "Abuja, Nigeria", linkedin: "linkedin.com/in/example",
        summary: "Licensed aircraft maintenance engineer with seven years in line and base maintenance on regional and business jets. Certifies work, leads night shifts and trains junior technicians, with a careful approach to records and troubleshooting.",
      },
      experience: [
        { id: "ex1", position: "Licensed Aircraft Engineer", company: "Savanna Regional Airways", startDate: "Mar 2022", current: true, description: bullets("Certify line maintenance on a fleet of nine regional jets", "Lead a night shift of six technicians, from handover to release", "Traced a repeat bleed-air fault to a chafed sensing line, ending four months of deferrals", "Mentor two trainees working towards their licences") },
        { id: "ex2", position: "Aircraft Maintenance Technician", company: "Harmattan Jet Services", startDate: "Jun 2018", endDate: "Feb 2022", description: bullets("Carried out A and C checks on business jets under supervision", "Replaced landing gear, wheels, brakes and flight control parts", "Kept tooling and calibration records ready for audit") },
      ],
      licences: [{ id: "li1", name: "Aircraft Maintenance Engineer's Licence", authority: "NCAA", number: "EXAMPLE-001", ratings: "Airframe and powerplant, CRJ-200, Embraer 170/190", expiry: "Aug 2028" }],
      education: [{ id: "ed1", school: "College of Aviation Technology, Zaria", degree: "Diploma", field: "Aircraft Maintenance Engineering", startDate: "2014", endDate: "2017" }],
      skills: [...skills("Technical", "Fault isolation", "Borescope inspection", "Engine runs", "Sheet metal repair"), ...skills("Working", "Shift leadership", "Technical records", "Human factors")],
      certifications: [{ id: "ce1", name: "Human Factors in Maintenance", issuer: "Example Training Centre", date: "2024" }],
      languages: [{ id: "la1", name: "English", level: "Fluent" }, { id: "la2", name: "Hausa", level: "Native" }],
    }),
  },
  {
    id: "nurse",
    label: "Nurse",
    data: normalizeResume({
      personal: {
        name: "Funmilayo Adéyẹmí", title: "Registered Nurse, Intensive Care", email: "funmilayo@example.com", phone: "+234 800 000 0000", location: "Lagos, Nigeria",
        summary: "Registered nurse with six years in intensive and emergency care. Calm under pressure, thorough with handovers and experienced in guiding families through difficult news.",
      },
      experience: [
        { id: "nu1", position: "Intensive Care Nurse", company: "Lagoon View Hospital", startDate: "Jan 2022", current: true, description: bullets("Care for ventilated patients in a 14-bed unit", "Act as shift lead twice a week, planning cover and handovers", "Helped rewrite the central line checklist now used on every shift") },
        { id: "nu2", position: "Emergency Department Nurse", company: "Mainland General Hospital", startDate: "Aug 2019", endDate: "Dec 2021", description: bullets("Triaged patients in a busy emergency department", "Gave medicines, wound care and post-operative monitoring", "Supervised student nurses on placement") },
      ],
      licences: [{ id: "nl1", name: "Registered Nurse", authority: "Nursing and Midwifery Council of Nigeria", number: "EXAMPLE-002", expiry: "Dec 2027" }],
      education: [{ id: "ne1", school: "University of Ibadan", degree: "Bachelor of Nursing Science", startDate: "2013", endDate: "2018" }],
      skills: skills("", "Ventilator care", "Triage", "Medicines administration", "Patient education", "Infection control"),
      certifications: [{ id: "nc1", name: "Advanced Cardiac Life Support", issuer: "Example Heart Foundation", date: "2025" }],
      languages: [{ id: "nla", name: "English", level: "Fluent" }, { id: "nlb", name: "Yorùbá", level: "Native" }],
    }),
  },
  {
    id: "accountant",
    label: "Accountant",
    data: normalizeResume({
      personal: {
        name: "Emeka Nwosu", title: "Management Accountant", email: "emeka@example.com", phone: "+234 800 000 0000", location: "Port Harcourt, Nigeria", linkedin: "linkedin.com/in/example",
        summary: "Chartered accountant with eight years in manufacturing and energy services. Turns messy ledgers into reports that managers use, and closes the month on time.",
      },
      experience: [
        { id: "ac1", position: "Management Accountant", company: "Delta Fabrication Works", startDate: "Apr 2021", current: true, description: bullets("Prepare monthly accounts and forecasts for three business units", "Cut month-end close from ten working days to six", "Built a cost model that managers now use to price new contracts") },
        { id: "ac2", position: "Audit Associate", company: "Okoro & Partners", startDate: "Sep 2017", endDate: "Mar 2021", description: bullets("Audited clients in retail, logistics and energy", "Led fieldwork teams of three", "Wrote control recommendations and followed up on them") },
      ],
      education: [{ id: "ae1", school: "University of Nigeria, Nsukka", degree: "BSc", field: "Accountancy", startDate: "2012", endDate: "2016", gpa: "4.4/5.0" }],
      skills: [...skills("Finance", "Forecasting", "IFRS reporting", "Costing", "Tax returns"), ...skills("Tools", "Excel", "Power BI", "Sage")],
      certifications: [{ id: "acc", name: "Associate Chartered Accountant", issuer: "ICAN", date: "2020" }],
    }),
  },
  {
    id: "graduate",
    label: "New graduate",
    customization: { order: ["summary", "education", "custom:service", "experience", "projects", "skills", "custom:volunteering", "languages", "references"] },
    data: normalizeResume({
      personal: {
        name: "Tari Briggs", title: "Computer Science Graduate", email: "tari@example.com", phone: "+234 800 000 0000", location: "Enugu, Nigeria", website: "example.com",
        summary: "Computer science graduate looking for a first role in software or data. Has built and launched two small apps and enjoys explaining technical things simply.",
      },
      education: [{ id: "ge1", school: "University of Port Harcourt", degree: "BSc", field: "Computer Science", startDate: "2020", endDate: "2025", gpa: "4.2/5.0" }],
      experience: [{ id: "gx1", position: "Software Intern", company: "Palmline Digital", startDate: "Apr 2024", endDate: "Sep 2024", description: bullets("Fixed bugs and wrote tests for a payments dashboard", "Built an export feature used by the support team") }],
      projects: [
        { id: "gp1", name: "Campus Ride Share", description: "A web app that matches students travelling the same route. Used by 150 students in its first term.", technologies: "React, Supabase" },
        { id: "gp2", name: "Final-year project", description: "Predicted power cuts on campus from two years of generator logs.", technologies: "Python, pandas" },
      ],
      skills: skills("", "Python", "JavaScript", "SQL", "Git", "Public speaking"),
      languages: [{ id: "gl1", name: "English", level: "Fluent" }],
      custom: [
        { id: "service", title: "National service", text: bullets("NYSC, Enugu State, 2025 to 2026", "Taught computer basics to two secondary school classes a week") },
        { id: "volunteering", title: "Volunteering", text: bullets("Organiser, Women in Code student chapter, 2023 to 2025") },
      ],
    }),
  },
];

export const sampleResumeData = examples[0].data;
