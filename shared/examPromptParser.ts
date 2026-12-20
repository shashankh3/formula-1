/**
 * Pure, lossless parser that transforms flat question prompts into structured
 * exam-screen blocks (Directions/Code Key/Given Data boxes, Series/Equation
 * strips, Q1/Q2 cards, Roman statements, candidate pairs, and highlighted
 * question stem) — keeping 100% of source characters intact.
 */

export interface PromptContextBox {
  label: string;
  text: string;
  tone: 'code' | 'passage' | 'data';
  codeTokens?: string[];
}

export interface PromptItem {
  badge: string;
  text: string;
  kind: 'statement' | 'quantity' | 'series' | 'pair';
}

export interface ParsedExamPrompt {
  isShortDirect: boolean;
  contextBoxes: PromptContextBox[];
  equationStrip?: { label: string; text: string };
  questionText: string;
  sectionHeading?: string;
  items: PromptItem[];
}

function splitCodeTokens(raw: string): string[] | undefined {
  // Split concise symbol legends like "?=< , ×== , β=≤" or "A*B(18)=8m N; A%B(24)=14m S"
  const bySemi = raw
    .split(/\s*;\s*/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (bySemi.length >= 2 && bySemi.every((s) => s.includes('=') && s.length <= 42)) {
    return bySemi;
  }
  const byComma = raw
    .split(/\s*,\s*/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (byComma.length >= 2 && byComma.every((s) => s.includes('=') && s.length <= 36)) {
    return byComma;
  }
  return undefined;
}

function splitQuestionTail(text: string): { setup: string; ask: string } {
  const clean = text.trim();
  if (clean.length < 95) {
    return { setup: '', ask: clean };
  }

  // Split at the final sentence if it clearly asks the question
  const askTrigger =
    /(?:^|[.!?]\s+)((?:Find|What|Which|How many|How much|Who|When|Where|Compare|Determine|Calculate|Check|In how many|In which|Direction of|If (?:only|both|the|p|x|a|all|no|none|more|2|3|4|5)\b|Total|Days for|Time for|Speed of|Volume of|Area of|Probability|Ratio of|Difference between|Average of|Sum of|Present|Can |Is |Are |Does |Do |Will |Could |Would |Best |Logical |Implicit |Valid |Most |Strongest |Cause )[^]*)$/i;

  const sentences = clean.split(/(?<=[.?!])\s+(?=[A-Z₹√(\d])/).filter(Boolean);
  if (sentences.length >= 2) {
    const last = sentences[sentences.length - 1].trim();
    const rest = sentences.slice(0, -1).join(' ').trim();
    if (
      rest.length >= 28 &&
      last.length >= 8 &&
      (last.endsWith('?') ||
        /^(Find|What|Which|How|Compare|Calculate|Determine|In how|Direction|Days|Time|Total|Ratio|Probability|Average|Sum|Difference|Best|Logical|Implicit|Valid|Most|Strongest|Cause|Unit|Value|Pick|Form)/i.test(
          last
        ) ||
        askTrigger.test(last))
    ) {
      return { setup: rest, ask: last };
    }
  }

  return { setup: '', ask: clean };
}

function parseTrailingItems(body: string): {
  lead: string;
  sectionHeading?: string;
  items: PromptItem[];
} {
  const text = body.trim();

  // 1) Candidate double-blank pairs:  A:(4,6)  B:(6,9)  C:(12,18)  D:(16,20)
  const pairsMatch = text.match(/^(.*?)\s+A:\(([^)]+)\)\s+B:\(([^)]+)\)\s+C:\(([^)]+)\)\s+D:\(([^)]+)\)\s*$/);
  if (pairsMatch) {
    return {
      lead: pairsMatch[1].trim(),
      sectionHeading: 'Candidate Pairs',
      items: [
        { badge: 'A', text: `(${pairsMatch[2].trim()})`, kind: 'pair' },
        { badge: 'B', text: `(${pairsMatch[3].trim()})`, kind: 'pair' },
        { badge: 'C', text: `(${pairsMatch[4].trim()})`, kind: 'pair' },
        { badge: 'D', text: `(${pairsMatch[5].trim()})`, kind: 'pair' },
      ],
    };
  }

  // 2) Pipe-separated series/sets:  X: ... | Y: ... | Z: ...   or   I. ... | II. ... | III. ...
  if (text.includes(' | ')) {
    const firstColonIdx = text.search(/\s+(?:X:|I\.|A:|Series\s*I[:.])/);
    if (firstColonIdx > 0) {
      const lead = text.slice(0, firstColonIdx).trim();
      const tail = text.slice(firstColonIdx).trim();
      const parts = tail.split(/\s*\|\s*/).map((s) => s.trim()).filter(Boolean);
      if (parts.length >= 2) {
        const items: PromptItem[] = [];
        for (const p of parts) {
          const pm = p.match(/^([IVX]+|[XYZABC])[:.]\s*(.+)$/);
          if (pm) {
            items.push({ badge: pm[1], text: pm[2].trim(), kind: 'series' });
          } else {
            items.push({ badge: String(items.length + 1), text: p, kind: 'series' });
          }
        }
        return {
          lead,
          sectionHeading: lead.toLowerCase().includes('series') ? 'Series to Compare' : 'Given Sets',
          items,
        };
      }
    }
  }

  // 3) Quantity Comparison: Q1: ... vs Q2: ...  (or Quantity I: ... Quantity II: ...)
  const q12Match = text.match(/^(.*?)\s*\b(Q1|Quantity\s*I)\s*:\s*([\s\S]+?)\s+(?:vs\.?\s+)?\b(Q2|Quantity\s*II)\s*:\s*([\s\S]+)$/i);
  if (q12Match) {
    return {
      lead: q12Match[1].replace(/:\s*$/, '').trim(),
      sectionHeading: 'Compare Both Quantities',
      items: [
        { badge: 'Quantity I', text: q12Match[3].trim(), kind: 'quantity' },
        { badge: 'Quantity II', text: q12Match[5].trim(), kind: 'quantity' },
      ],
    };
  }

  // 4) Roman-numeral Statements / Conclusions / Assumptions / Check items: I. ... II. ... (III. ... IV. ... V. ...)
  const headingMatch = text.match(
    /^(.*?)\s*(Conclusions|Assumptions|Valid assumptions\?|Statements|Which is (?:NOT )?true\?|Which (?:CANNOT|pairs)[^?:]*\?|Reverse Syllogism:)?\s*(I\.\s+[\s\S]+)$/i
  );
  if (headingMatch && /\sII\.\s/.test(headingMatch[3])) {
    const romanParts = headingMatch[3]
      .split(/\s+(?=(?:V|IV|III|II|I)\.\s)/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (romanParts.length >= 2) {
      const items: PromptItem[] = romanParts.map((part) => {
        const m = part.match(/^(V|IV|III|II|I)\.\s*([\s\S]+)$/);
        return m
          ? { badge: m[1], text: m[2].trim(), kind: 'statement' }
          : { badge: '•', text: part, kind: 'statement' };
      });
      const rawLead = (headingMatch[1] ?? '').trim();
      const rawHead = (headingMatch[2] ?? '').replace(/:\s*$/, '').trim();
      let sectionHeading = 'Statements';
      let lead = rawLead;
      if (/^conclusions$/i.test(rawHead)) sectionHeading = 'Conclusions';
      else if (/assumptions/i.test(rawHead)) {
        sectionHeading = 'Assumptions';
        if (rawHead.endsWith('?')) lead = `${lead} ${rawHead}`.trim();
      } else if (/true\?|cannot/i.test(rawHead)) {
        sectionHeading = 'Check Each Statement';
        lead = `${lead} ${rawHead}`.trim();
      } else if (/^DS:/i.test(lead)) {
        sectionHeading = 'Statements';
      } else if (/which/i.test(lead)) {
        sectionHeading = 'Check Each Statement';
      } else if (/conclusions\s*:/i.test(lead)) {
        sectionHeading = 'Conclusions';
      } else if (/assumptions\s*:/i.test(lead)) {
        sectionHeading = 'Assumptions';
      }
      return { lead: lead.replace(/:\s*$/, '').trim(), sectionHeading, items };
    }
  }

  // 5) Reverse Syllogism IV: ... V: ...  or  A: ... B: ... C: ...
  const revIVMatch = text.match(/^(.*?\?)\s+(IV:\s+[\s\S]+?)\s+(V:\s+[\s\S]+)$/);
  if (revIVMatch) {
    return {
      lead: revIVMatch[1].trim(),
      sectionHeading: 'Statement Sets',
      items: [
        { badge: 'IV', text: revIVMatch[2].replace(/^IV:\s*/, '').trim(), kind: 'statement' },
        { badge: 'V', text: revIVMatch[3].replace(/^V:\s*/, '').trim(), kind: 'statement' },
      ],
    };
  }
  const revABCMatch = text.match(/^(.*?\?)\s+(A:\s+[\s\S]+?)\s+(B:\s+[\s\S]+?)\s+(C:\s+[\s\S]+)$/);
  if (revABCMatch) {
    return {
      lead: revABCMatch[1].trim(),
      sectionHeading: 'Statement Sets',
      items: [
        { badge: 'A', text: revABCMatch[2].replace(/^A:\s*/, '').trim(), kind: 'statement' },
        { badge: 'B', text: revABCMatch[3].replace(/^B:\s*/, '').trim(), kind: 'statement' },
        { badge: 'C', text: revABCMatch[4].replace(/^C:\s*/, '').trim(), kind: 'statement' },
      ],
    };
  }

  // 6) Lowercase lettered clauses:  (a) ...  (b) ...  (c) ...
  if (/\(a\)\s/.test(text) && /\(b\)\s/.test(text)) {
    const idx = text.search(/\(a\)\s/);
    const lead = text.slice(0, idx).trim();
    const tail = text.slice(idx).trim();
    const parts = tail.split(/\s+(?=\([a-d]\)\s)/).map((s) => s.trim()).filter(Boolean);
    if (parts.length >= 2) {
      return {
        lead,
        sectionHeading: 'Evaluate Statements',
        items: parts.map((p) => {
          const m = p.match(/^\(([a-d])\)\s*([\s\S]+)$/);
          return m
            ? { badge: m[1].toUpperCase(), text: m[2].trim(), kind: 'statement' }
            : { badge: '•', text: p, kind: 'statement' };
        }),
      };
    }
  }

  // 7) Parenthesized numeric options:  (1) 12 m  (2) 18 m  (3) 20 m
  if (/\(1\)\s/.test(text) && /\(2\)\s/.test(text) && !/\(1\)/.test(text.slice(0, 12))) {
    const idx = text.search(/\(1\)\s/);
    const lead = text.slice(0, idx).trim();
    const tail = text.slice(idx).trim();
    const parts = tail.split(/\s+(?=\([1-5]\)\s)/).map((s) => s.trim()).filter(Boolean);
    if (parts.length >= 2) {
      return {
        lead,
        sectionHeading: 'Candidates',
        items: parts.map((p) => {
          const m = p.match(/^\(([1-5])\)\s*([\s\S]+)$/);
          return m
            ? { badge: m[1], text: m[2].trim(), kind: 'pair' }
            : { badge: '•', text: p, kind: 'pair' };
        }),
      };
    }
  }

  return { lead: text, items: [] };
}

export function parseExamPrompt(rawPrompt: string): ParsedExamPrompt {
  let working = rawPrompt.replace(/\s{2,}/g, ' ').trim();
  const contextBoxes: PromptContextBox[] = [];
  let equationStrip: { label: string; text: string } | undefined;

  // Strip explicit "DS:" prefix into a clean label tag inside section context
  const isDS = /^DS:\s*/i.test(working);
  if (isDS) {
    working = working.replace(/^DS:\s*/i, '').trim();
  }

  // Extract leading Code Legend:  "Code (...): ... . <rest>"
  const codeMatch = working.match(
    /^((?:Same(?:\s+\d+m)?\s+)?Code(?:\s*\([^)]+\))?)\s*:\s*([\s\S]+?)\.\s+((?:Statement|Statements|Given|Chain|In |Which |How |A[A-Z]*\b|M\*|T%5|U\s%|Q&P|P@Q|If |Let )[\s\S]+)$/i
  );
  if (codeMatch) {
    const codeText = codeMatch[2].trim();
    contextBoxes.push({
      label: codeMatch[1].trim().toUpperCase(),
      text: codeText,
      tone: 'code',
      codeTokens: splitCodeTokens(codeText),
    });
    working = codeMatch[3].trim();
  }

  // Extract "Statement: ..." right before "Conclusions:" or "Assumptions:"
  const stmtMatch = working.match(
    /^Statement\s*:\s*([\s\S]+?)(?:\.\s+|\s+)(?=(?:Conclusions|Assumptions)\s*:)/i
  );
  if (stmtMatch) {
    contextBoxes.push({
      label: 'STATEMENT',
      text: stmtMatch[1].trim().replace(/^["“]|["”]$/g, ''),
      tone: 'passage',
    });
    working = working.slice(stmtMatch[0].length).trim();
  }

  // Extract "Given: ..." right before question sentence (in coded directions / blood chains)
  const givenMatch = working.match(/^Given\s*:\s*([\s\S]+?)\.\s+([\s\S]+)$/i);
  if (givenMatch && givenMatch[1].length >= 8 && givenMatch[1].length <= 160) {
    contextBoxes.push({
      label: 'GIVEN RELATION',
      text: givenMatch[1].trim(),
      tone: 'data',
    });
    working = givenMatch[2].trim();
  }

  // Extract leading "Series:" / "Wrong series:" into an equation strip
  const seriesMatch = working.match(/^(Wrong\s+[Ss]eries|Series)\s*:\s*([\s\S]+?)\.\s+([\s\S]+)$/);
  if (seriesMatch) {
    equationStrip = {
      label: /wrong/i.test(seriesMatch[1]) ? 'WRONG NUMBER SERIES' : 'NUMBER SERIES',
      text: seriesMatch[2].trim(),
    };
    working = seriesMatch[3].trim();
  }

  // Extract "Eq I: ... Eq II: ... Find/Compare ..."
  const eqPairMatch = working.match(/^(Eq\s*I\s*:[\s\S]+?)\.\s+((?:Find|Compare|Which|What)[\s\S]+)$/i);
  if (eqPairMatch && !equationStrip) {
    equationStrip = {
      label: 'EQUATIONS',
      text: eqPairMatch[1].trim(),
    };
    working = eqPairMatch[2].trim();
  }

  // Parse trailing structured items (Q1/Q2, Statements I/II/III, Pipe series, Pairs, (a)(b)(c), (1)(2)(3))
  const { lead, sectionHeading, items } = parseTrailingItems(working);

  // For long un-structured stems, split setup data into a clean "GIVEN DATA" card
  let questionText = lead;
  if (items.length === 0 && !equationStrip) {
    const { setup, ask } = splitQuestionTail(lead);
    if (setup) {
      // Detect labeled DI/Caselet prefix cleanly
      const diLabelMatch = setup.match(
        /^([A-Za-z0-9 &+\-']+?(?:DI|Caselet|Table|Pie DI|Bar Graph|Donut\+Line DI))\s*(?:\(([^)]+)\))?\s*:\s*([\s\S]+)$/
      );
      if (diLabelMatch) {
        const extra = diLabelMatch[2] ? ` (${diLabelMatch[2].trim()})` : '';
        contextBoxes.push({
          label: `DATA · ${diLabelMatch[1].trim().toUpperCase()}`,
          text: `${diLabelMatch[3].trim()}${extra ? ` [${diLabelMatch[2].trim()}]` : ''}`,
          tone: 'data',
        });
      } else {
        contextBoxes.push({
          label: isDS ? 'DATA SUFFICIENCY' : contextBoxes.some((b) => b.tone === 'code') ? 'EXPRESSION' : 'GIVEN DATA',
          text: setup,
          tone: contextBoxes.some((b) => b.tone === 'code') ? 'data' : 'passage',
        });
      }
      questionText = ask;
    }
  } else if (isDS && lead.length > 0 && contextBoxes.length === 0) {
    contextBoxes.push({
      label: 'DATA SUFFICIENCY',
      text: lead,
      tone: 'data',
    });
    questionText = 'Which statement(s) are sufficient to answer the question?';
  }

  // If questionText starts with "Conclusions:" or "Assumptions:" and items exist, tidy the prompt
  if (items.length > 0 && /^(?:Conclusions|Assumptions)\s*:?$/i.test(questionText)) {
    questionText =
      /^Conclusions/i.test(questionText)
        ? 'Which conclusion(s) logically follow?'
        : 'Which assumption(s) are implicit?';
  }

  // Tidy trailing colon when followed by structured rows (e.g. "Find X, Y, Z:")
  if (items.length > 0 && questionText.trim().endsWith(':')) {
    questionText = questionText.trim().replace(/:\s*$/, '');
  }

  // Fallback safeguard: never leave questionText empty
  if (!questionText.trim()) {
    questionText = working;
  }

  // Detect short crisp recall/formula questions (no boxes, no lists, no equation strip)
  const isShortDirect =
    contextBoxes.length === 0 &&
    !equationStrip &&
    items.length === 0 &&
    questionText.length <= 72;

  // If DS and we had a lead that wasn't pushed yet (e.g. alongside context box), keep it visible
  if (isDS && contextBoxes.length > 0 && !contextBoxes.some((b) => b.label === 'DATA SUFFICIENCY') && !lead.includes('?')) {
    contextBoxes.push({ label: 'DATA SUFFICIENCY', text: lead, tone: 'data' });
  }

  return {
    isShortDirect,
    contextBoxes,
    equationStrip,
    questionText,
    sectionHeading,
    items,
  };
}
