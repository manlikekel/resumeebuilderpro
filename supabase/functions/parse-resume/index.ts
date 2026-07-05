// AI-powered resume parser. Accepts either extracted plain text or a PDF (base64)
// and returns a partial ResumeData structure.

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const SYSTEM_PROMPT = `You extract structured resume data from a user's uploaded CV/resume.
Return ONLY a valid JSON object matching this exact TypeScript shape (omit fields you can't find, but keep arrays even if empty):

{
  "personal": {
    "name": string, "title": string, "email": string, "phone": string,
    "location": string, "website": string, "linkedin": string, "summary": string
  },
  "experience": [{ "company": string, "position": string, "startDate": string, "endDate": string, "current": boolean, "description": string }],
  "education":  [{ "school": string, "degree": string, "field": string, "startDate": string, "endDate": string, "gpa": string }],
  "skills":     [{ "name": string, "level": number (1-5), "category": string }],
  "projects":   [{ "name": string, "description": string, "url": string, "technologies": string }],
  "certifications": [{ "name": string, "issuer": string, "date": string, "credentialId": string, "url": string }],
  "references": [{ "name": string, "title": string, "company": string, "email": string, "phone": string, "relationship": string }]
}

Rules:
- For experience.description, use bullet points prefixed with "• " and separated by \\n.
- Dates should be human readable (e.g. "Jan 2021", "2018"). If currently held, set current=true and endDate="".
- skills.level: infer 1-5 from context; default 3 if unclear. category: infer (Frontend, Backend, Design, etc.) or "General".
- Fill missing string fields with "".
- Return ONLY the JSON, no markdown, no code fences, no commentary.`;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      return new Response(JSON.stringify({ error: "Missing LOVABLE_API_KEY" }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const { text, pdfBase64, mimeType, filename } = await req.json();

    const userContent: any[] = [
      { type: "text", text: "Extract this resume into the required JSON structure." },
    ];

    if (pdfBase64) {
      userContent.push({
        type: "file",
        file: {
          filename: filename || "resume.pdf",
          file_data: `data:${mimeType || "application/pdf"};base64,${pdfBase64}`,
        },
      });
    } else if (text) {
      userContent.push({ type: "text", text: `Resume content:\n\n${text}` });
    } else {
      return new Response(JSON.stringify({ error: "Provide 'text' or 'pdfBase64'" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const aiRes = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Lovable-API-Key": LOVABLE_API_KEY,
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: userContent },
        ],
        response_format: { type: "json_object" },
      }),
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
    const raw: string = data?.choices?.[0]?.message?.content ?? "{}";
    let parsed: any;
    try {
      parsed = JSON.parse(raw);
    } catch {
      const match = raw.match(/\{[\s\S]*\}/);
      parsed = match ? JSON.parse(match[0]) : {};
    }

    return new Response(JSON.stringify({ resume: parsed }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e?.message ?? String(e) }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
