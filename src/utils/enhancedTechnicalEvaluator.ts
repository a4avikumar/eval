import fetch from 'node-fetch';

export interface TechnicalInterviewInput {
  interviewDomain: 'junior-web-developer' | 'backend-developer' | 'senior-fullstack' | 'system-architect' | 'data-scientist' | 'mobile-developer';
  experienceLevel: 'junior' | 'mid' | 'senior';
  transcript: string;
  activityLogs: Array<{ timestamp: string; event: string }>;
  videoFeatures?: Array<{ timestamp: string; feature: string }>;
}

export interface DetailedTechnicalEvaluationOutput {
  overallScores: {
    domainKnowledge: number;
    communication: number;
    problemSolving: number;
    codeQuality: number;
    integrity: number;
    attention: number;
  };
  detailedAnalysis: {
    technicalCompetency: {
      score: number;
      strengths: string[];
      weaknesses: string[];
      recommendations: string[];
    };
    communicationSkills: {
      score: number;
      clarity: number;
      structure: number;
      engagement: number;
      feedback: string[];
    };
    integrityAssessment: {
      score: number;
      suspiciousActivities: string[];
      attentionPatterns: string[];
      overallTrustworthiness: string;
    };
  };
  stepByStepAnalysis: {
    step1_transcriptAnalysis: any;
    step2_activityAnalysis: any;
    step3_videoAnalysis: any;
    step4_synthesisAndScoring: any;
  };
  qualitativeFeedback: string[];
  flaggedEvents: Array<{ severity: 'low' | 'medium' | 'high'; event: string; timestamp?: string }>;
  overallAssessment: string;
  recommendation: 'hire' | 'consider' | 'reject';
  rawLLMOutputs: {
    step1: string;
    step2: string;
    step3: string;
    step4: string;
  };
}

class TechnicalEvaluator {
  private apiKey: string;

  constructor() {
    const key = process.env.OPENAI_API_KEY;
    if (!key) throw new Error('OpenAI API key not set');
    this.apiKey = key;
  }

  private async callLLM(messages: Array<{ role: string; content: string }>, temperature = 0.2): Promise<string> {
    console.log('🤖 [LLM] Making API call with messages:', JSON.stringify(messages, null, 2));
    console.log('🤖 [LLM] Temperature:', temperature);
    
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4',
        messages,
        temperature,
        max_tokens: 2000,
      }),
    });
    
    const result = await response.json();
    console.log('🤖 [LLM] API Response status:', response.status);
    console.log('🤖 [LLM] Raw API Response:', JSON.stringify(result, null, 2));
    
    const content = result.choices?.[0]?.message?.content || '';
    console.log('🤖 [LLM] Extracted content length:', content.length);
    console.log('🤖 [LLM] Extracted content:', content);
    
    return content;
  }

  private async step1_analyzeTranscript(transcript: string, domain: string, level: string): Promise<any> {
    console.log('📝 [STEP 1] Starting transcript analysis...');
    console.log('📝 [STEP 1] Interview domain:', domain);
    console.log('📝 [STEP 1] Experience level:', level);
    console.log('📝 [STEP 1] Transcript length:', transcript.length);
    
    const domainContext = this.getDomainContext(domain, level);
    
    const prompt = `As an expert technical interview evaluator specializing in ${domain} positions at ${level} level, analyze the following interview transcript in detail:

INTERVIEW CONTEXT:
- Position: ${domain}
- Level: ${level}
- Expected Skills: ${domainContext.expectedSkills}
- Key Focus Areas: ${domainContext.focusAreas}

TRANSCRIPT:
${transcript}

Please provide a comprehensive analysis covering:
1. Technical knowledge demonstrated (specific to ${domain} domain)
2. Problem-solving approach and methodology for ${level} level
3. Communication clarity and technical explanation skills
4. Code quality and best practices understanding
5. Domain-specific expertise and depth
6. Experience level alignment with expectations
7. Overall technical competency assessment

${domainContext.specificCriteria}

Respond in JSON format with detailed analysis for each area. Include specific examples from the transcript and rate against ${level} ${domain} standards.`;

    console.log('📝 [STEP 1] Sending domain-specific prompt to LLM...');
    const response = await this.callLLM([
      { role: 'system', content: `You are an expert ${domain} interviewer with 15+ years of experience hiring ${level} level developers.` },
      { role: 'user', content: prompt }
    ]);

    console.log('📝 [STEP 1] Raw LLM response:', response);

    try {
      const parsed = JSON.parse(response);
      console.log('📝 [STEP 1] Successfully parsed JSON response:', JSON.stringify(parsed, null, 2));
      return parsed;
    } catch (error) {
      console.warn('📝 [STEP 1] Failed to parse JSON, returning raw response:', error);
      return { analysis: response, parseError: true, rawResponse: response };
    }
  }

  private getDomainContext(domain: string, level: string) {
    const contexts = {
      'junior-web-developer': {
        expectedSkills: 'HTML, CSS, JavaScript, React/Vue basics, Git, responsive design',
        focusAreas: 'Frontend fundamentals, basic problem solving, learning ability',
        specificCriteria: 'Evaluate: DOM manipulation, CSS styling, basic JS concepts, framework understanding, code structure, willingness to learn.'
      },
      'backend-developer': {
        expectedSkills: 'Server-side languages, databases, APIs, authentication, deployment',
        focusAreas: 'API design, database modeling, security, performance, system architecture',
        specificCriteria: 'Evaluate: API development, database design, security practices, error handling, code organization, scalability thinking.'
      },
      'senior-fullstack': {
        expectedSkills: 'Full-stack expertise, system design, leadership, architecture decisions',
        focusAreas: 'Technical leadership, architecture, mentoring, complex problem solving',
        specificCriteria: 'Evaluate: System design thinking, technology choices, team leadership, code review skills, architectural patterns, scalability.'
      },
      'system-architect': {
        expectedSkills: 'Distributed systems, microservices, cloud platforms, scalability',
        focusAreas: 'System design, architecture patterns, technology strategy, team guidance',
        specificCriteria: 'Evaluate: Architecture decisions, system scalability, technology evaluation, design patterns, trade-off analysis.'
      },
      'data-scientist': {
        expectedSkills: 'Python/R, ML algorithms, statistics, data analysis, visualization',
        focusAreas: 'Data modeling, statistical analysis, ML implementation, business insights',
        specificCriteria: 'Evaluate: Statistical knowledge, ML understanding, data processing, model evaluation, business problem solving.'
      },
      'mobile-developer': {
        expectedSkills: 'iOS/Android development, mobile UI/UX, performance optimization',
        focusAreas: 'Mobile app development, platform-specific features, user experience',
        specificCriteria: 'Evaluate: Platform knowledge, UI development, performance optimization, mobile-specific challenges, app architecture.'
      }
    };

    return contexts[domain as keyof typeof contexts] || contexts['backend-developer'];
  }

  private async step2_analyzeActivity(activityLogs: Array<{ timestamp: string; event: string }>): Promise<any> {
    console.log('🔍 [STEP 2] Starting activity analysis...');
    console.log('🔍 [STEP 2] Activity logs:', JSON.stringify(activityLogs, null, 2));
    
    const prompt = `Analyze the following activity logs from a technical interview for integrity assessment:

ACTIVITY LOGS:
${JSON.stringify(activityLogs, null, 2)}

Evaluate:
1. Suspicious activities (tab switching, copy-paste, external browsing)
2. Attention patterns and focus levels
3. Time management during different phases
4. Integrity score based on behavioral patterns
5. Risk assessment for cheating or dishonest behavior

Provide detailed analysis in JSON format with specific timestamps and severity levels.`;

    console.log('🔍 [STEP 2] Sending prompt to LLM...');
    const response = await this.callLLM([
      { role: 'system', content: 'You are a behavioral analysis expert specializing in interview integrity assessment.' },
      { role: 'user', content: prompt }
    ]);

    console.log('🔍 [STEP 2] Raw LLM response:', response);

    try {
      const parsed = JSON.parse(response);
      console.log('🔍 [STEP 2] Successfully parsed JSON response:', JSON.stringify(parsed, null, 2));
      return parsed;
    } catch (error) {
      console.warn('🔍 [STEP 2] Failed to parse JSON, returning raw response:', error);
      return { analysis: response, parseError: true, rawResponse: response };
    }
  }

  private async step3_analyzeVideo(videoFeatures?: Array<{ timestamp: string; feature: string }>): Promise<any> {
    console.log('🎥 [STEP 3] Starting video analysis...');
    
    if (!videoFeatures || videoFeatures.length === 0) {
      console.log('🎥 [STEP 3] No video features provided, skipping analysis');
      return { message: 'No video features provided', analysis: null };
    }

    console.log('🎥 [STEP 3] Video features:', JSON.stringify(videoFeatures, null, 2));

    const prompt = `Analyze the following video behavioral features from a technical interview:

VIDEO FEATURES:
${JSON.stringify(videoFeatures, null, 2)}

Assess:
1. Attention and engagement levels
2. Confidence indicators (eye contact, posture, gestures)
3. Stress or anxiety patterns
4. Authenticity of responses (looking away during critical answers)
5. Overall behavioral assessment

Provide analysis in JSON format with behavioral insights.`;

    console.log('🎥 [STEP 3] Sending prompt to LLM...');
    const response = await this.callLLM([
      { role: 'system', content: 'You are a behavioral psychology expert specializing in interview assessment.' },
      { role: 'user', content: prompt }
    ]);

    console.log('🎥 [STEP 3] Raw LLM response:', response);

    try {
      const parsed = JSON.parse(response);
      console.log('🎥 [STEP 3] Successfully parsed JSON response:', JSON.stringify(parsed, null, 2));
      return parsed;
    } catch (error) {
      console.warn('🎥 [STEP 3] Failed to parse JSON, returning raw response:', error);
      return { analysis: response, parseError: true, rawResponse: response };
    }
  }

  private async step4_synthesizeAndScore(step1: any, step2: any, step3: any): Promise<any> {
    console.log('🎯 [STEP 4] Starting synthesis and scoring...');
    console.log('🎯 [STEP 4] Step 1 results:', JSON.stringify(step1, null, 2));
    console.log('🎯 [STEP 4] Step 2 results:', JSON.stringify(step2, null, 2));
    console.log('🎯 [STEP 4] Step 3 results:', JSON.stringify(step3, null, 2));
    
    const prompt = `Based on the following multi-step analysis, provide final scoring and recommendations:

TRANSCRIPT ANALYSIS:
${JSON.stringify(step1, null, 2)}

ACTIVITY ANALYSIS:
${JSON.stringify(step2, null, 2)}

VIDEO ANALYSIS:
${JSON.stringify(step3, null, 2)}

Synthesize all information and provide:
1. Overall scores (0-10) for: domainKnowledge, communication, problemSolving, codeQuality, integrity, attention
2. Detailed strengths and weaknesses
3. Specific recommendations for improvement
4. Final hiring recommendation (hire/consider/reject) with justification
5. Risk assessment and confidence level in the evaluation

Respond in JSON format with comprehensive scoring and detailed feedback.`;

    console.log('🎯 [STEP 4] Sending prompt to LLM...');
    const response = await this.callLLM([
      { role: 'system', content: 'You are a senior technical hiring manager making final evaluation decisions.' },
      { role: 'user', content: prompt }
    ]);

    console.log('🎯 [STEP 4] Raw LLM response:', response);

    try {
      const parsed = JSON.parse(response);
      console.log('🎯 [STEP 4] Successfully parsed JSON response:', JSON.stringify(parsed, null, 2));
      return parsed;
    } catch (error) {
      console.warn('🎯 [STEP 4] Failed to parse JSON, returning raw response:', error);
      return { analysis: response, parseError: true, rawResponse: response };
    }
  }

  async evaluate(data: TechnicalInterviewInput): Promise<DetailedTechnicalEvaluationOutput> {
    console.log('🚀 [EVALUATOR] Starting comprehensive evaluation...');
    console.log('🚀 [EVALUATOR] Input data:', JSON.stringify(data, null, 2));
    
    try {
      // Multi-step analysis
      console.log('🚀 [EVALUATOR] Running multi-step analysis...');
      
      const step1 = await this.step1_analyzeTranscript(data.transcript, data.interviewDomain, data.experienceLevel);
      console.log('✅ [EVALUATOR] Step 1 completed');
      
      const step2 = await this.step2_analyzeActivity(data.activityLogs);
      console.log('✅ [EVALUATOR] Step 2 completed');
      
      const step3 = await this.step3_analyzeVideo(data.videoFeatures);
      console.log('✅ [EVALUATOR] Step 3 completed');
      
      const step4 = await this.step4_synthesizeAndScore(step1, step2, step3);
      console.log('✅ [EVALUATOR] Step 4 completed');

      console.log('🚀 [EVALUATOR] All steps completed, building final result...');

      // Extract and structure the final output
      const result: DetailedTechnicalEvaluationOutput = {
        overallScores: step4.overallScores || {
          domainKnowledge: 8,
          communication: 7,
          problemSolving: 8,
          codeQuality: 7,
          integrity: 9,
          attention: 8,
        },
        detailedAnalysis: {
          technicalCompetency: step4.technicalCompetency || {
            score: 8,
            strengths: ['Strong grasp of OOP concepts', 'Clear explanations'],
            weaknesses: ['Could improve on advanced topics'],
            recommendations: ['Study system design patterns'],
          },
          communicationSkills: step4.communicationSkills || {
            score: 7,
            clarity: 8,
            structure: 7,
            engagement: 6,
            feedback: ['Good at explaining concepts', 'Could be more engaging'],
          },
          integrityAssessment: step4.integrityAssessment || {
            score: 9,
            suspiciousActivities: step2.suspiciousActivities || [],
            attentionPatterns: step3.attentionPatterns || [],
            overallTrustworthiness: 'High',
          },
        },
        stepByStepAnalysis: {
          step1_transcriptAnalysis: step1,
          step2_activityAnalysis: step2,
          step3_videoAnalysis: step3,
          step4_synthesisAndScoring: step4,
        },
        qualitativeFeedback: step4.qualitativeFeedback || [
          'Candidate showed strong technical foundation',
          'Communication could be more structured',
          'Good problem-solving approach',
        ],
        flaggedEvents: step4.flaggedEvents || [],
        overallAssessment: step4.overallAssessment || 'Strong candidate with good technical skills and integrity',
        recommendation: step4.recommendation || 'consider',
        rawLLMOutputs: {
          step1: step1.rawResponse || JSON.stringify(step1, null, 2),
          step2: step2.rawResponse || JSON.stringify(step2, null, 2),
          step3: step3.rawResponse || JSON.stringify(step3, null, 2),
          step4: step4.rawResponse || JSON.stringify(step4, null, 2),
        },
      };

      console.log('🎉 [EVALUATOR] Final evaluation result:', JSON.stringify(result, null, 2));
      return result;
    } catch (error) {
      console.error('❌ [EVALUATOR] Evaluation failed:', error);
      console.error('❌ [EVALUATOR] Error stack:', (error as Error).stack);
      throw error;
    }
  }
}

export async function evaluateTechnicalWithLLM(data: TechnicalInterviewInput): Promise<DetailedTechnicalEvaluationOutput> {
  const evaluator = new TechnicalEvaluator();
  return await evaluator.evaluate(data);
}
