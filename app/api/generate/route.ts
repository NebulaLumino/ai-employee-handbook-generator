import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { companySize, industry, stateJurisdiction, remotePolicy, benefitsTier, unionStatus } = body;

  if (!companySize || !industry) {
    return NextResponse.json({ error: 'Company size and industry are required' }, { status: 400 });
  }

  const apiKey = process.env.DEEPSEEK_API_KEY || process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: 'API key not configured' }, { status: 500 });
  }

  const prompt = `You are an HR compliance attorney and employment law specialist. Generate a comprehensive employee handbook:

**Company Size:** ${companySize}
**Industry:** ${industry}
**State Jurisdiction:** ${stateJurisdiction || 'General (Federal baseline)'}
**Remote Work Policy:** ${remotePolicy || 'Standard in-office'}
**Benefits Tier:** ${benefitsTier || 'Standard benefits package'}
**Union Status:** ${unionStatus || 'Non-union'}

Please generate:

1. **HANDBOOK SECTIONS** — A complete table of contents for an employee handbook tailored to this organization, with descriptions of what each section covers.

2. **POLICY DRAFTS** — Draft the following key policies in detail:
   - Equal Employment Opportunity / Non-Discrimination Policy
   - Anti-Harassment and Retaliation Policy
   - Remote Work / Telecommuting Policy (if applicable)
   - Paid Time Off (PTO) Policy
   - Leave of Absence Policy (FMLA, state equivalents)
   - Code of Conduct
   - Social Media and Confidentiality Policy
   - Performance Management Policy
   - Dress Code / Professional Standards
   - Technology Acceptable Use Policy

3. **COMPLIANCE CHECKLIST** — A comprehensive compliance checklist covering:
   - Federal requirements (EEOC, DOL, NLRB, OSHA, etc.)
   - State-specific requirements for ${stateJurisdiction}
   - Industry-specific regulations
   - Required workplace postings
   - New hire reporting requirements

4. **STATE-SPECIFIC ADDENDA** — Required state-specific addenda for ${stateJurisdiction}, including:
   - State meal/rest break requirements
   - State-specific leave entitlements
   - Pay stub requirements
   - State privacy laws
   - Non-compete enforceability notes

5. **ACKNOWLEDGMENT FORM** — A standard employee handbook acknowledgment and receipt form for new hires to sign.

Format professionally with clear sections. These are starting drafts — note where legal counsel review is essential before implementation.`;

  try {
    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 4500,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      return NextResponse.json({ error: `API error: ${response.status}` }, { status: 500 });
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || 'No output generated.';

    return NextResponse.json({ result: content });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: `Request failed: ${message}` }, { status: 500 });
  }
}
