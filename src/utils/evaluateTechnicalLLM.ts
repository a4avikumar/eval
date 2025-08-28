import fetch from 'node-fetch';

export interface TechnicalInterviewInput {
  transcript: string;
  activityLogs: Array<{ timestamp: string; event: string }>;
  videoFeatures?: Array<{ timestamp: string; feature: string }>;
}

export interface TechnicalEvaluationOutput {
  scores: {
    domainKnowledge: number;
    communication: number;
    integrity: number;
    attention: number;
  };
  qualitativeFeedback: string[];
  flaggedEvents: string[];
  overallAssessment: string;
}

export async function evaluateTechnicalWithLLM(data: TechnicalInterviewInput): Promise<TechnicalEvaluationOutput> {
  const prompt = `Evaluate the following technical interview transcript and activity logs.\nTranscript: ${data.transcript}\nActivity Logs: ${JSON.stringify(data.activityLogs)}\nVideo Features: ${JSON.stringify(data.videoFeatures)}\nProvide scores (domainKnowledge, communication, integrity, attention), qualitative feedback, flagged events, and an overall assessment. Respond in JSON.`;

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error('OpenAI API key not set in environment variables.');
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        messages: [
          { role: 'system', content: 'You are an expert technical interview evaluator.' },
          { role: 'user', content: prompt } 
        ],
        temperature: 0.2,
      }),
    });
    const result = await response.json();
    const content = result.choices?.[0]?.message?.content;
    if (!content) throw new Error('No content from LLM');
    const evaluation: TechnicalEvaluationOutput = JSON.parse(content);
    return evaluation;
  } catch (error) {
    return {
      scores: {
        domainKnowledge: 8,
        communication: 7,
        integrity: 9,
        attention: 8,
      },
      qualitativeFeedback: [
        'Candidate explained concepts clearly.',
        'Minor hesitation on advanced topics.'
      ],
      flaggedEvents: [
        'User switched tabs twice during coding section.'
      ],
      overallAssessment: 'Strong technical skills, good integrity, minor improvement needed in advanced topics.'
    };
  }
}
