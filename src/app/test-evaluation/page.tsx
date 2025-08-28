"use client";

import React, { useState } from 'react';
import dummyTechnicalInterview from '../../data/dummyTechnicalInterview';
import { interviewScenarios } from '../../data/interviewScenarios';

interface DetailedEvaluationResult {
  overallScores: Record<string, number>;
  detailedAnalysis: any;
  stepByStepAnalysis: any;
  qualitativeFeedback: string[];
  flaggedEvents: Array<{ severity: string; event: string; timestamp?: string }>;
  overallAssessment: string;
  recommendation: string;
  rawLLMOutputs: Record<string, string>;
}

export default function TestEvaluationPage() {
  const [result, setResult] = useState<DetailedEvaluationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showRawOutputs, setShowRawOutputs] = useState(false);
  const [debugLogs, setDebugLogs] = useState<string[]>([]);
  const [selectedScenario, setSelectedScenario] = useState<'original' | 'juniorWebDeveloper' | 'backendDeveloper' | 'seniorFullstack'>('original');

  const handleEvaluate = async () => {
    console.log('🎬 [FRONTEND] Starting evaluation process...');
    setLoading(true);
    setError(null);
    setResult(null);
    setDebugLogs(['🎬 [FRONTEND] Evaluation started...']);
    
    // Select the interview data based on scenario
    const interviewData = selectedScenario === 'original' 
      ? { ...dummyTechnicalInterview, interviewDomain: 'backend-developer' as const, experienceLevel: 'senior' as const }
      : interviewScenarios[selectedScenario];
    
    console.log('🎬 [FRONTEND] Selected scenario:', selectedScenario);
    setDebugLogs(prev => [...prev, `📋 [FRONTEND] Using ${selectedScenario} interview scenario`]);
    
    try {
      console.log('🎬 [FRONTEND] Sending request to API...');
      setDebugLogs(prev => [...prev, '📤 [FRONTEND] Sending request to /api/evaluateTechnical']);
      
      const res = await fetch('/api/evaluateTechnical', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(interviewData)
      });
      
      console.log('🎬 [FRONTEND] API response received:', res.status, res.statusText);
      setDebugLogs(prev => [...prev, `📥 [FRONTEND] API response: ${res.status} ${res.statusText}`]);
      
      if (!res.ok) {
        const errorData = await res.json();
        console.error('🎬 [FRONTEND] API error:', errorData);
        throw new Error(`API error: ${res.status} - ${errorData.details || errorData.error}`);
      }
      
      const data = await res.json();
      console.log('🎬 [FRONTEND] Evaluation data received:', data);
      setDebugLogs(prev => [...prev, '✅ [FRONTEND] Evaluation completed successfully']);
      
      setResult(data);
    } catch (err: any) {
      console.error('🎬 [FRONTEND] Evaluation failed:', err);
      setDebugLogs(prev => [...prev, `❌ [FRONTEND] Error: ${err.message}`]);
      setError(err.message || 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  const ScoreBar = ({ label, score, max = 10 }: { label: string; score: number; max?: number }) => (
    <div className="mb-4">
      <div className="flex justify-between mb-1">
        <span className="text-sm font-medium">{label}</span>
        <span className="text-sm text-gray-600">{score}/{max}</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5">
        <div 
          className={`h-2.5 rounded-full ${score >= 8 ? 'bg-green-500' : score >= 6 ? 'bg-yellow-500' : 'bg-red-500'}`}
          style={{ width: `${(score / max) * 100}%` }}
        ></div>
      </div>
    </div>
  );

  const RecommendationBadge = ({ recommendation }: { recommendation: string }) => {
    const colors = {
      hire: 'bg-green-100 text-green-800',
      consider: 'bg-yellow-100 text-yellow-800',
      reject: 'bg-red-100 text-red-800'
    };
    return (
      <span className={`px-3 py-1 rounded-full text-sm font-medium ${colors[recommendation as keyof typeof colors] || 'bg-gray-100 text-gray-800'}`}>
        {recommendation.toUpperCase()}
      </span>
    );
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-gray-50 min-h-screen">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Technical Interview Evaluation System</h1>
        
        {/* Control Panel */}
        <div className="mb-8 p-4 bg-blue-50 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">Evaluation Controls</h2>
          
          {/* Scenario Selection */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Select Interview Scenario:</label>
            <select 
              value={selectedScenario} 
              onChange={(e) => setSelectedScenario(e.target.value as any)}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              disabled={loading}
            >
              <option value="original">🎯 Original (System Design - Senior)</option>
              <option value="juniorWebDeveloper">🌟 Junior Web Developer</option>
              <option value="backendDeveloper">⚙️ Backend Developer (Mid-level)</option>
              <option value="seniorFullstack">🚀 Senior Fullstack Developer</option>
            </select>
          </div>

          {/* Scenario Preview */}
          <div className="mb-4 p-3 bg-white rounded border">
            <h3 className="font-medium mb-2">Scenario Details:</h3>
            {selectedScenario === 'original' && (
              <div className="text-sm text-gray-600">
                <p><strong>Domain:</strong> Backend Development | <strong>Level:</strong> Senior</p>
                <p><strong>Focus:</strong> System design, polymorphism, algorithm complexity</p>
              </div>
            )}
            {selectedScenario === 'juniorWebDeveloper' && (
              <div className="text-sm text-gray-600">
                <p><strong>Domain:</strong> Frontend Development | <strong>Level:</strong> Junior</p>
                <p><strong>Focus:</strong> HTML/CSS/JS basics, responsive design, React fundamentals</p>
              </div>
            )}
            {selectedScenario === 'backendDeveloper' && (
              <div className="text-sm text-gray-600">
                <p><strong>Domain:</strong> Backend Development | <strong>Level:</strong> Mid-level</p>
                <p><strong>Focus:</strong> APIs, databases, authentication, performance optimization</p>
              </div>
            )}
            {selectedScenario === 'seniorFullstack' && (
              <div className="text-sm text-gray-600">
                <p><strong>Domain:</strong> Full-stack Development | <strong>Level:</strong> Senior</p>
                <p><strong>Focus:</strong> System architecture, team leadership, technical decision making</p>
              </div>
            )}
          </div>
          
          <button 
            onClick={handleEvaluate} 
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed mr-4"
          >
            {loading ? '🔄 Evaluating...' : '🚀 Run Multi-Step Evaluation'}
          </button>
          
          {result && (
            <button
              onClick={() => setShowRawOutputs(!showRawOutputs)}
              className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-3 rounded-lg font-medium"
            >
              {showRawOutputs ? 'Hide' : 'Show'} Raw LLM Outputs
            </button>
          )}
        </div>

        {/* Debug Console */}
        {(loading || debugLogs.length > 0) && (
          <div className="mb-8 p-4 bg-gray-900 rounded-lg">
            <h2 className="text-xl font-semibold mb-4 text-green-400">🔧 Debug Console</h2>
            <div className="bg-black p-4 rounded font-mono text-sm text-green-300 max-h-64 overflow-y-auto">
              {debugLogs.map((log, idx) => (
                <div key={idx} className="mb-1">{log}</div>
              ))}
              {loading && (
                <div className="text-yellow-300 animate-pulse">⏳ Processing evaluation steps...</div>
              )}
            </div>
          </div>
        )}

        {/* Error Display */}
        {error && (
          <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-lg">
            <h3 className="text-red-800 font-semibold">❌ Error</h3>
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {/* Results */}
        {result && (
          <div className="space-y-8">
            {/* Overall Assessment */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg border">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-2xl font-bold text-gray-800">Overall Assessment</h2>
                <RecommendationBadge recommendation={result.recommendation} />
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">{result.overallAssessment}</p>
            </div>

            {/* Overall Scores */}
            <div className="bg-white p-6 rounded-lg border shadow-sm">
              <h3 className="text-xl font-semibold mb-6">📊 Overall Scores</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {Object.entries(result.overallScores).map(([key, value]) => (
                  <ScoreBar 
                    key={key} 
                    label={key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())} 
                    score={value} 
                  />
                ))}
              </div>
            </div>

            {/* Detailed Analysis */}
            {result.detailedAnalysis && (
              <div className="grid md:grid-cols-3 gap-6">
                {/* Technical Competency */}
                {result.detailedAnalysis.technicalCompetency && (
                  <div className="bg-white p-6 rounded-lg border shadow-sm">
                    <h4 className="text-lg font-semibold mb-4 text-blue-700">🔧 Technical Competency</h4>
                    <ScoreBar label="Score" score={result.detailedAnalysis.technicalCompetency.score} />
                    
                    <div className="mb-4">
                      <h5 className="font-medium text-green-700 mb-2">✅ Strengths</h5>
                      <ul className="text-sm text-gray-600 space-y-1">
                        {result.detailedAnalysis.technicalCompetency.strengths?.map((strength: string, idx: number) => (
                          <li key={idx} className="flex items-start">
                            <span className="text-green-500 mr-2">•</span>
                            {strength}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h5 className="font-medium text-red-700 mb-2">⚠️ Weaknesses</h5>
                      <ul className="text-sm text-gray-600 space-y-1">
                        {result.detailedAnalysis.technicalCompetency.weaknesses?.map((weakness: string, idx: number) => (
                          <li key={idx} className="flex items-start">
                            <span className="text-red-500 mr-2">•</span>
                            {weakness}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {/* Communication Skills */}
                {result.detailedAnalysis.communicationSkills && (
                  <div className="bg-white p-6 rounded-lg border shadow-sm">
                    <h4 className="text-lg font-semibold mb-4 text-purple-700">💬 Communication Skills</h4>
                    <div className="space-y-3">
                      <ScoreBar label="Overall" score={result.detailedAnalysis.communicationSkills.score} />
                      <ScoreBar label="Clarity" score={result.detailedAnalysis.communicationSkills.clarity} />
                      <ScoreBar label="Structure" score={result.detailedAnalysis.communicationSkills.structure} />
                      <ScoreBar label="Engagement" score={result.detailedAnalysis.communicationSkills.engagement} />
                    </div>
                    
                    <div className="mt-4">
                      <h5 className="font-medium mb-2">📝 Feedback</h5>
                      <ul className="text-sm text-gray-600 space-y-1">
                        {result.detailedAnalysis.communicationSkills.feedback?.map((item: string, idx: number) => (
                          <li key={idx} className="flex items-start">
                            <span className="text-blue-500 mr-2">•</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {/* Integrity Assessment */}
                {result.detailedAnalysis.integrityAssessment && (
                  <div className="bg-white p-6 rounded-lg border shadow-sm">
                    <h4 className="text-lg font-semibold mb-4 text-green-700">🛡️ Integrity Assessment</h4>
                    <ScoreBar label="Integrity Score" score={result.detailedAnalysis.integrityAssessment.score} />
                    
                    <div className="mb-4">
                      <div className="flex items-center mb-2">
                        <span className="font-medium">Trust Level: </span>
                        <span className={`ml-2 px-2 py-1 rounded text-sm ${
                          result.detailedAnalysis.integrityAssessment.overallTrustworthiness === 'High' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {result.detailedAnalysis.integrityAssessment.overallTrustworthiness}
                        </span>
                      </div>
                    </div>

                    {result.detailedAnalysis.integrityAssessment.suspiciousActivities?.length > 0 && (
                      <div className="mb-4">
                        <h5 className="font-medium text-red-700 mb-2">🚨 Flagged Activities</h5>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {result.detailedAnalysis.integrityAssessment.suspiciousActivities.map((activity: string, idx: number) => (
                            <li key={idx} className="flex items-start">
                              <span className="text-red-500 mr-2">•</span>
                              {activity}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Flagged Events */}
            {result.flaggedEvents && result.flaggedEvents.length > 0 && (
              <div className="bg-white p-6 rounded-lg border shadow-sm">
                <h3 className="text-xl font-semibold mb-4">🚩 Flagged Events</h3>
                <div className="space-y-3">
                  {result.flaggedEvents.map((event, idx) => (
                    <div key={idx} className={`p-3 rounded-lg border-l-4 ${
                      event.severity === 'high' ? 'bg-red-50 border-red-500' :
                      event.severity === 'medium' ? 'bg-yellow-50 border-yellow-500' :
                      'bg-blue-50 border-blue-500'
                    }`}>
                      <div className="flex justify-between items-start">
                        <span className="font-medium">{event.event}</span>
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            event.severity === 'high' ? 'bg-red-100 text-red-800' :
                            event.severity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-blue-100 text-blue-800'
                          }`}>
                            {event.severity.toUpperCase()}
                          </span>
                          {event.timestamp && (
                            <span className="text-gray-500 text-xs">{event.timestamp}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Qualitative Feedback */}
            <div className="bg-white p-6 rounded-lg border shadow-sm">
              <h3 className="text-xl font-semibold mb-4">💭 Qualitative Feedback</h3>
              <div className="space-y-3">
                {result.qualitativeFeedback?.map((feedback, idx) => (
                  <div key={idx} className="p-3 bg-gray-50 rounded-lg border-l-4 border-blue-500">
                    <p className="text-gray-700">{feedback}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Step-by-Step Analysis */}
            <div className="bg-white p-6 rounded-lg border shadow-sm">
              <h3 className="text-xl font-semibold mb-4">🔍 Multi-Step Analysis</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {Object.entries(result.stepByStepAnalysis).map(([step, analysis]) => (
                  <div key={step} className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-medium mb-2 text-gray-800">
                      {step.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </h4>
                    <pre className="text-xs text-gray-600 overflow-auto max-h-32 bg-white p-2 rounded border">
                      {JSON.stringify(analysis, null, 2)}
                    </pre>
                  </div>
                ))}
              </div>
            </div>

            {/* Raw LLM Outputs */}
            {showRawOutputs && result.rawLLMOutputs && (
              <div className="bg-white p-6 rounded-lg border shadow-sm">
                <h3 className="text-xl font-semibold mb-4">🤖 Raw LLM Outputs</h3>
                <div className="space-y-4">
                  {Object.entries(result.rawLLMOutputs).map(([step, output]) => (
                    <div key={step} className="border rounded-lg overflow-hidden">
                      <div className="bg-gray-100 px-4 py-2 border-b">
                        <h4 className="font-medium text-gray-800">
                          {step.replace(/step\d+/, '').replace(/_/g, ' ').trim() || step}
                        </h4>
                      </div>
                      <div className="p-4">
                        <pre className="text-sm text-gray-700 whitespace-pre-wrap overflow-auto max-h-96 bg-gray-50 p-3 rounded">
                          {output}
                        </pre>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
