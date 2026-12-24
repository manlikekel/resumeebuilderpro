import { describe, expect, it } from "vitest";
import { linesFromHtml } from "@/lib/import/readDocx";
import { parseLines } from "@/lib/import/parseLines";
import { closeUp } from "@/lib/import/lines";
import { normalizeResume } from "@/lib/normalizeResume";

const read = (html: string) => normalizeResume(parseLines(linesFromHtml(html)));

const CV = `
<h1>CHIOMA EZE</h1><p>14 Marina Road, Lagos | +234 803 555 0101 | chioma@example.com | linkedin.com/in/chioma</p>
<p><strong>CAREER OBJECTIVE</strong></p><p>To grow as an engineer.</p>
<p><strong>WORK EXPERIENCE</strong></p>
<p><strong>Aero Contractors, Lagos</strong>\tJan 2019 – Present</p><p>Aircraft Maintenance Engineer</p><ul><li>Performed line maintenance</li><li>Trained two juniors</li></ul>
<p><strong>NAF Base, Kaduna</strong>\tMarch 2016 – December 2018</p><p>Maintenance Technician</p><ul><li>Assisted on C-checks</li></ul>
<p><strong>EDUCATION</strong></p><p>B.Sc Physics, University of Ilorin, 2015 (Second Class Upper)</p>
<p><strong>LICENCES AND RATINGS</strong></p><ul><li>AME Licence, NCAA, No. AMEL 1234, Ratings: B737, valid to Aug 2028</li></ul>
<p><strong>SKILLS</strong></p><p>Technical: Avionics, Borescope</p>
<p><strong>LANGUAGES</strong></p><p>English (fluent), Igbo - native</p>
<p><strong>HOBBIES</strong></p><p>Chess</p>
<p><strong>REFERENCES</strong></p><p>Available on request</p>`;

describe("import without AI", () => {
  const d = read(CV);

  it("finds the contact details", () => {
    expect(d.personal).toMatchObject({ name: "Chioma Eze", email: "chioma@example.com", phone: "+234 803 555 0101", location: "14 Marina Road, Lagos", linkedin: "linkedin.com/in/chioma", summary: "To grow as an engineer." });
  });

  it("splits jobs, and tells the job title from the company", () => {
    expect(d.experience).toHaveLength(2);
    expect(d.experience[0]).toMatchObject({ position: "Aircraft Maintenance Engineer", company: "Aero Contractors, Lagos", startDate: "Jan 2019", current: true, description: "• Performed line maintenance\n• Trained two juniors" });
    expect(d.experience[1]).toMatchObject({ position: "Maintenance Technician", endDate: "December 2018", current: false });
  });

  it("reads education, licences, skills and languages", () => {
    expect(d.education[0]).toMatchObject({ school: "University of Ilorin", degree: "B.Sc", field: "Physics (Second Class Upper)", endDate: "2015" });
    expect(d.licences[0]).toMatchObject({ name: "AME Licence", authority: "NCAA", number: "AMEL 1234", ratings: "B737", expiry: "Aug 2028" });
    expect(d.skills.map((s) => [s.name, s.category])).toEqual([["Avionics", "Technical"], ["Borescope", "Technical"]]);
    expect(d.languages.map((l) => [l.name, l.level])).toEqual([["English", "Fluent"], ["Igbo", "Native"]]);
  });

  it("keeps sections it has no place for", () => {
    expect(d.custom.map((c) => [c.title, c.text])).toEqual([["Hobbies", "Chess"], ["References", "Available on request"]]);
  });

  it("copes with odd input", () => {
    expect(read("<p>Hello</p>").experience).toEqual([]);
    expect(() => read("")).not.toThrow();
    expect(closeUp("E D U C A T I O N")).toBe("EDUCATION");
    expect(closeUp("I am A B tester")).toBe("I am A B tester");
  });
});
