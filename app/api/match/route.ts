import { NextResponse } from "next/server";
import { callLLM, ChatMessage } from "@/lib/llm";
import schemesData from "@/data/schemes.json";

export interface UserProfile {
  age: number | string;
  occupation: string;
  state: string;
  income: string;
  gender?: string;
  language: string;
}

export interface MatchedSchemeResult {
  scheme_id: string;
  name: string;
  official_url: string;
  eligible_reason: string;
  benefit_summary: string;
  documents: string[];
  next_step: string;
}

interface RawModelSchemeItem {
  scheme_id: string;
  eligible_reason?: string;
  benefit_summary?: string;
  documents?: string[];
  next_step?: string;
}

interface SchemeDefinition {
  id: string;
  name: string;
  min_age?: number;
  max_age?: number;
  benefit: string;
  eligibility: string;
  documents_required: string[];
  official_url: string;
}

function cleanJsonString(raw: string): string {
  let cleaned = raw.trim();

  // Strip markdown code fences if present
  if (cleaned.startsWith("```")) {
    cleaned = cleaned.replace(/^```(?:json)?\s*/i, "");
    cleaned = cleaned.replace(/\s*```$/i, "");
  }

  // Find array boundaries if extra text exists
  const firstBracket = cleaned.indexOf("[");
  const lastBracket = cleaned.lastIndexOf("]");
  if (firstBracket !== -1 && lastBracket !== -1 && lastBracket >= firstBracket) {
    cleaned = cleaned.substring(firstBracket, lastBracket + 1);
  }

  return cleaned.trim();
}

function getLanguageGuidance(language: string): string {
  const langLower = language.toLowerCase();

  if (langLower.includes("marathi")) {
    return `CRITICAL LANGUAGE REQUIREMENT FOR MARATHI (मराठी):
- You MUST write in 100% pure, authentic Marathi (शुद्ध मराठी).
- STRICTLY FORBIDDEN: DO NOT use Hindi words, Hindi grammar, or mixed Hindi-Marathi.
- Required Marathi vocabulary rules:
  * DO NOT write "आवेदन करें" -> Use "अर्ज करा"
  * DO NOT write "के लिए" -> Use "साठी"
  * DO NOT write "मिलता है" / "मिलेगा" -> Use "मिळते" / "मिळेल"
  * DO NOT write "करना होगा" -> Use "करावे लागेल"
  * DO NOT write "दस्तावेज़" / "दस्तावेज" -> Use "कागदपत्रे"
  * DO NOT write "बैंक में" -> Use "बँकेत" / "बँक शाखेत"
  * DO NOT write "आप" / "आपका" -> Use "तुम्ही" / "तुमचे"
  * DO NOT write "योजनाएं" -> Use "योजना"
  * DO NOT write "जरूरत" -> Use "गरज"
- Every sentence, benefit description, document checklist item, and next step MUST be in grammatically correct Marathi.`;
  }

  if (langLower.includes("hindi")) {
    return `CRITICAL LANGUAGE REQUIREMENT FOR HINDI (हिंदी):
- Write in simple, natural everyday Hindi (सरल हिंदी) at an 8th-grade level.
- Keep sentences clear, direct, and respectful for gig workers, laborers, and rural families.`;
  }

  if (langLower.includes("tamil")) {
    return `CRITICAL LANGUAGE REQUIREMENT FOR TAMIL (தமிழ்):
- Write in 100% clear, natural everyday Tamil (எளிய தமிழ்).
- Ensure all text, document names, and next steps are written purely in Tamil script.
- DO NOT mix Hindi or untranslated bureaucratic terms.`;
  }

  if (langLower.includes("telugu")) {
    return `CRITICAL LANGUAGE REQUIREMENT FOR TELUGU (తెలుగు):
- Write in clear, natural everyday Telugu (సరళమైన తెలుగు) in Telugu script.`;
  }

  if (langLower.includes("bengali")) {
    return `CRITICAL LANGUAGE REQUIREMENT FOR BENGALI (বাংলা):
- Write in clear, natural everyday Bengali (সহজ বাংলা) in Bengali script.`;
  }

  if (langLower.includes("kannada")) {
    return `CRITICAL LANGUAGE REQUIREMENT FOR KANNADA (ಕನ್ನಡ):
- Write in simple, natural everyday Kannada (ಸರಳ ಕನ್ನಡ) in Kannada script.`;
  }

  if (langLower.includes("gujarati")) {
    return `CRITICAL LANGUAGE REQUIREMENT FOR GUJARATI (ગુજરાતી):
- Write in simple, natural everyday Gujarati (સરળ ગુજરાતી) in Gujarati script.`;
  }

  return `CRITICAL LANGUAGE REQUIREMENT:
- Write in simple, natural ${language} at an 8th-grade reading level.`;
}

export async function POST(request: Request) {
  try {
    const body: UserProfile = await request.json();
    const { age, occupation, state, income, gender, language } = body;

    const parsedAge = Number(age);
    if (isNaN(parsedAge) || !occupation || !state || !income || !language) {
      return NextResponse.json(
        { error: "Please fill in all required fields (Age, Occupation, State, Income, and Language)." },
        { status: 400 }
      );
    }

    const allSchemes = schemesData as SchemeDefinition[];

    // 1. DETERMINISTIC PRE-FILTERING:
    // Strictly filter out schemes where citizen violates hard eligibility boundaries (especially age & occupation)
    const eligibleCandidates = allSchemes.filter((scheme) => {
      // Age check: If scheme requires min_age, citizen must be >= min_age
      if (scheme.min_age !== undefined && parsedAge < scheme.min_age) {
        return false;
      }
      // If scheme requires max_age, citizen must be <= max_age
      if (scheme.max_age !== undefined && parsedAge > scheme.max_age) {
        return false;
      }

      // Occupation checks:
      // PM-KISAN is exclusively for farmers with agricultural land
      if (scheme.id === "pm-kisan" && occupation !== "Farmer") {
        return false;
      }

      // PM-SVANidhi is for street vendors / hawkers / unorganized sellers
      if (
        scheme.id === "pm-svanidhi" &&
        !["Street vendor", "Other"].includes(occupation)
      ) {
        return false;
      }

      // e-Shram & PM-SYM are strictly for unorganized workers (exclude formal salaried)
      if (
        ["e-shram", "pm-sym"].includes(scheme.id) &&
        ["Salaried", "Student"].includes(occupation)
      ) {
        return false;
      }

      // Income limit check for subsidized pension schemes
      if (
        scheme.id === "pm-sym" &&
        ["₹3,00,000 - ₹5,00,000", "Above ₹5,00,000"].includes(income)
      ) {
        return false;
      }

      if (
        scheme.id === "atal-pension-yojana" &&
        income === "Above ₹5,00,000"
      ) {
        return false;
      }

      return true;
    });

    // If no schemes qualify under deterministic rules, return empty match immediately
    if (eligibleCandidates.length === 0) {
      return NextResponse.json({
        success: true,
        count: 0,
        language,
        schemes: [],
      });
    }

    const languageInstruction = getLanguageGuidance(language);

    const systemPrompt = `You are "Sarkari Sahayak", an official government welfare schemes matching assistant.
You are given a citizen profile and a list of PRE-FILTERED schemes that this citizen strictly meets the initial criteria for.

CRITICAL RULES:
1. ONLY use the schemes provided in the Candidate Schemes list. DO NOT add or invent any other scheme.
2. Under NO circumstance should you include any scheme that is not in the candidate list.
3. ${languageInstruction}
4. For each scheme in Candidate Schemes, explain:
   - "eligible_reason": 1-2 simple sentences explaining why this citizen qualifies based on their age (${parsedAge} years) and work as a ${occupation}.
   - "benefit_summary": simple clear summary of the exact financial or insurance benefit.
   - "documents": checklist array of required documents in ${language}.
   - "next_step": clear step on where to apply in ${language}.
5. STRICT OUTPUT FORMAT:
   Return ONLY a valid JSON array of objects with the exact keys:
   [
     {
       "scheme_id": "exact_id",
       "eligible_reason": "text in ${language}",
       "benefit_summary": "text in ${language}",
       "documents": ["item 1 in ${language}", "item 2 in ${language}"],
       "next_step": "text in ${language}"
     }
   ]
No markdown fences, no explanatory text. Raw JSON array only.`;

    const userPrompt = `Citizen Profile:
- Age: ${parsedAge} years old
- Occupation: ${occupation}
- State: ${state}
- Annual Household Income: ${income}
- Gender: ${gender || "Not specified"}
- Target Language: ${language}

Candidate Schemes (Pre-screened for eligibility):
${JSON.stringify(
  eligibleCandidates.map((s) => ({
    id: s.id,
    name: s.name,
    min_age: s.min_age,
    max_age: s.max_age,
    benefit: s.benefit,
    eligibility: s.eligibility,
    documents_required: s.documents_required,
  })),
  null,
  2
)}

Return the valid raw JSON array in ${language}:`;

    const messages: ChatMessage[] = [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ];

    const modelResponseText = await callLLM(messages, 0.1);

    let rawList: RawModelSchemeItem[] = [];
    try {
      const sanitized = cleanJsonString(modelResponseText);
      rawList = JSON.parse(sanitized);
      if (!Array.isArray(rawList)) {
        rawList = [];
      }
    } catch (parseError) {
      console.error("Failed to parse LLM JSON output:", modelResponseText, parseError);
      return NextResponse.json(
        {
          error: "Could not process scheme recommendations at this moment. Please try again.",
        },
        { status: 502 }
      );
    }

    // 2. DETERMINISTIC POST-FILTERING & METADATA MERGING:
    // Ensure that even if the model returned an unauthorized scheme, it is strictly rejected.
    const candidateMap = new Map(eligibleCandidates.map((s) => [s.id, s]));
    const matchedSchemes: MatchedSchemeResult[] = [];

    for (const item of rawList) {
      const original = candidateMap.get(item.scheme_id);
      if (!original) {
        continue;
      }

      // Extra safety guard: Verify age bounds explicitly
      if (original.min_age !== undefined && parsedAge < original.min_age) {
        continue;
      }
      if (original.max_age !== undefined && parsedAge > original.max_age) {
        continue;
      }

      matchedSchemes.push({
        scheme_id: original.id,
        name: original.name,
        official_url: original.official_url,
        eligible_reason: item.eligible_reason || "Eligible based on your profile details.",
        benefit_summary: item.benefit_summary || original.benefit,
        documents:
          Array.isArray(item.documents) && item.documents.length > 0
            ? item.documents
            : original.documents_required,
        next_step:
          item.next_step || `Visit the official portal at ${original.official_url} to register.`,
      });
    }

    return NextResponse.json({
      success: true,
      count: matchedSchemes.length,
      language,
      schemes: matchedSchemes,
    });
  } catch (err: unknown) {
    const error = err as Error;
    console.error("Error in /api/match:", error);
    return NextResponse.json(
      {
        error: error.message || "An unexpected error occurred while matching schemes.",
      },
      { status: 500 }
    );
  }
}
