// AI-powered assistant for resume authoring.
// Actions: rewrite_bullets | generate_summary | ats_score | cover_letter | grammar_check

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const MODEL = "google/gemini-2.5-flash";

const PROMPTS: Record<string, string> = {
  rewrite_bullets: `You are an expert resume writer. Rewrite the given bullet points into strong, quantified achievement statements.
Rules:
- Start each bullet with a powerful action verb.
- Add plausible metrics (%, $, #) only when clearly implied — otherwise keep achievements concrete.
- Keep each bullet on one line, prefix with "• ", separated by newlines.
- No fluff, no first-person pronouns, no repeats.
Return ONLY the rewritten bullets. No preamble, no commentary.`,

  generate_summary: `You are an expert resume writer. Write a compelling 2-3 sentence professional summary (about 45-70 words) for the candidate.
Rules:
- Third person, active voice.
- Highlight years of experience, top domain, top 2-3 strengths, and business impact.
- No clichés like "hard-working", "team player", "results-oriented".
Return ONLY the summary text. No preamble.`,

  ats_score: `You are an ATS (Applicant Tracking System) evaluator. Score the candidate's resume against the target job description.
Return a STRICT JSON object of this shape and nothing else:
{
  "score": number 0-100,
  "matchedKeywords": string[],
  "missingKeywords": string[],
  "strengths": string[],
  "improvements": string[]
}
Rules:
- score = weighted match of hard skills (60%), title/seniority alignment (20%), impact/quantification (20%).
- missingKeywords = important skills/tools present in the JD but absent from the resume.
- strengths / improvements = 2-4 short bullet phrases each.`,

  cover_letter: `You are an expert career coach. Write a tailored cover letter for the candidate applying to the given job description.
Rules:
- 3-4 concise paragraphs, roughly 220-320 words.
- Open with a hook (why this company/role), middle two paragraphs prove fit with specific accomplishments from the resume, close with a confident call to action.
- No clichés. No "I am writing to apply". No "To Whom It May Concern".
- Sign off with the candidate's name.
Return ONLY the cover letter body text.`,

  grammar_check: `You are a professional editor. Review the resume text for grammar, clarity, tone, tense consistency, and passive voice.
Return a STRICT JSON object and nothing else:
{
  "overallTone": string,
  "issues": [ { "original": string, "suggestion": string, "reason": string } ]
}
Rules:
- Return at most 12 of the highest-impact issues.
- "reason" is one short phrase.`,
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      return new Response(JSON.stringify({ error: "Missing LOVABLE_API_KEY" }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const { action, payload } = await req.json();
    const system = PROMPTS[action];
    if (!system) {
      return new Response(JSON.stringify({ error: `Unknown action: ${action}` }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const jsonMode = action === "ats_score" || action === "grammar_check";

    const userText = (() => {
      switch (action) {
        case "rewrite_bullets":
          return `Role: ${payload.position || ""} at ${payload.company || ""}\nCurrent bullets / notes:\n${payload.text || ""}`;
        case "generate_summary":
          return `Candidate:\nName: ${payload.name || ""}\nTitle: ${payload.title || ""}\nTop skills: ${payload.skills || ""}\nRecent experience: ${payload.experience || ""}\n${payload.notes ? `Notes: ${payload.notes}` : ""}`;
        case "ats_score":
          return `RESUME:\n${payload.resumeText}\n\nJOB DESCRIPTION:\n${payload.jobDescription}`;
        case "cover_letter":
          return `RESUME:\n${payload.resumeText}\n\nJOB DESCRIPTION:\n${payload.jobDescription}\n\nCandidate name: ${payload.name || ""}`;
        case "grammar_check":
          return `Resume text:\n${payload.resumeText}`;
        default:
          return "";
      }
    })();

    const body: any = {
      model: MODEL,
      messages: [
        { role: "system", content: system },
        { role: "user", content: userText },
      ],
    };
    if (jsonMode) body.response_format = { type: "json_object" };

    const aiRes = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Lovable-API-Key": LOVABLE_API_KEY },
      body: JSON.stringify(body),
    });

    if (!aiRes.ok) {
      const errText = await aiRes.text();
      if (aiRes.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit reached. Please try again in a moment." }), {
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (aiRes.status === 402) {
        return new Response(JSON.stringify({ error: "AI credits exhausted. Please add credits to continue." }), {
          status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      return new Response(JSON.stringify({ error: `AI gateway error: ${errText}` }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const data = await aiRes.json();
    const raw: string = data?.choices?.[0]?.message?.content ?? "";

    if (jsonMode) {
      let parsed: any = {};
      try { parsed = JSON.parse(raw); }
      catch {
        const m = raw.match(/\{[\s\S]*\}/);
        parsed = m ? JSON.parse(m[0]) : {};
      }
      return new Response(JSON.stringify({ result: parsed }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ result: raw.trim() }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e?.message ?? String(e) }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
