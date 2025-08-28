import { NextRequest, NextResponse } from 'next/server';
import { evaluateTechnicalWithLLM, TechnicalInterviewInput } from '../../../utils/enhancedTechnicalEvaluator';

export async function POST(request: NextRequest) {
  console.log('🌐 [API] Received evaluation request');
  
  try {
    const data: TechnicalInterviewInput = await request.json();
    console.log('🌐 [API] Parsed request data:', JSON.stringify(data, null, 2));
    
    console.log('🌐 [API] Starting evaluation process...');
    const startTime = Date.now();
    
    const evaluation = await evaluateTechnicalWithLLM(data);
    
    const endTime = Date.now();
    console.log(`🌐 [API] Evaluation completed in ${endTime - startTime}ms`);
    console.log('🌐 [API] Final evaluation result:', JSON.stringify(evaluation, null, 2));
    
    return NextResponse.json(evaluation);
  } catch (error) {
    console.error('❌ [API] Evaluation failed:', error);
    console.error('❌ [API] Error details:', {
      message: (error as Error).message,
      stack: (error as Error).stack,
      name: (error as Error).name
    });
    
    return NextResponse.json({ 
      error: 'Evaluation failed', 
      details: (error as Error).message,
      timestamp: new Date().toISOString()
    }, { status: 500 });
  }
}
