import { DesignSystem, AIConfig } from '../types';

interface AIIterationRequest {
  currentDesign: DesignSystem;
  instruction: string;
  context?: {
    industry?: string;
    targetAudience?: string;
    mood?: string;
  };
}

interface AIIterationResponse {
  designSystem: DesignSystem;
  explanation?: string;
}

/**
 * AI API Service for design iteration
 * Supports multiple providers with graceful fallback
 */
export class AIApiService {
  private config: AIConfig;

  constructor(config: AIConfig) {
    this.config = config;
  }

  /**
   * Check if AI is enabled and configured
   */
  isEnabled(): boolean {
    return this.config.enabled && !!this.config.apiKey;
  }

  /**
   * Iterate design using AI API
   */
  async iterateWithAI(request: AIIterationRequest): Promise<AIIterationResponse> {
    if (!this.isEnabled()) {
      throw new Error('AI API is not enabled or configured');
    }

    try {
      switch (this.config.provider) {
        case 'openai':
          return await this.callOpenAI(request);
        case 'anthropic':
          return await this.callAnthropic(request);
        case 'custom':
          return await this.callCustomAPI(request);
        default:
          throw new Error(`Unsupported AI provider: ${this.config.provider}`);
      }
    } catch (error) {
      console.error('AI API error:', error);
      throw error;
    }
  }

  /**
   * Get AI suggestions for improving the design
   */
  async getAISuggestions(design: DesignSystem): Promise<string[]> {
    if (!this.isEnabled()) {
      return [];
    }

    try {
      // TODO: Implement AI API call
      // const prompt = `Analyze this design system and provide 3-5 specific suggestions for improvement. Focus on accessibility, consistency, and user experience. Design system: ${JSON.stringify(design, null, 2)}`;
      
      // This would call the AI API
      // For now, return mock suggestions
      return [
        'Consider increasing contrast for better accessibility',
        'Typography scale could be more consistent',
        'Add more semantic color tokens',
      ];
    } catch (error) {
      console.error('AI suggestions error:', error);
      return [];
    }
  }

  /**
   * Call OpenAI API
   */
  private async callOpenAI(request: AIIterationRequest): Promise<AIIterationResponse> {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.config.apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are a design system expert. Modify the provided design system based on the user\'s instruction. Return only valid JSON matching the DesignSystem interface.',
          },
          {
            role: 'user',
            content: `Current design system: ${JSON.stringify(request.currentDesign, null, 2)}\n\nInstruction: ${request.instruction}\n\nReturn the modified design system as JSON.`,
          },
        ],
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.statusText}`);
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content;
    
    if (!content) {
      throw new Error('No response from OpenAI');
    }

    // Parse JSON from response
    const designSystem = JSON.parse(content) as DesignSystem;
    return { designSystem };
  }

  /**
   * Call Anthropic API
   */
  private async callAnthropic(request: AIIterationRequest): Promise<AIIterationResponse> {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': this.config.apiKey!,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-3-opus-20240229',
        max_tokens: 4096,
        messages: [
          {
            role: 'user',
            content: `Modify this design system based on the instruction. Return only valid JSON.\n\nDesign System: ${JSON.stringify(request.currentDesign, null, 2)}\n\nInstruction: ${request.instruction}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      throw new Error(`Anthropic API error: ${response.statusText}`);
    }

    const data = await response.json();
    const content = data.content[0]?.text;
    
    if (!content) {
      throw new Error('No response from Anthropic');
    }

    const designSystem = JSON.parse(content) as DesignSystem;
    return { designSystem };
  }

  /**
   * Call custom API endpoint
   */
  private async callCustomAPI(request: AIIterationRequest): Promise<AIIterationResponse> {
    if (!this.config.endpoint) {
      throw new Error('Custom API endpoint not configured');
    }

    const response = await fetch(this.config.endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(this.config.apiKey && { 'Authorization': `Bearer ${this.config.apiKey}` }),
      },
      body: JSON.stringify({
        design: request.currentDesign,
        instruction: request.instruction,
        context: request.context,
      }),
    });

    if (!response.ok) {
      throw new Error(`Custom API error: ${response.statusText}`);
    }

    const data = await response.json();
    return {
      designSystem: data.designSystem as DesignSystem,
      explanation: data.explanation,
    };
  }
}

/**
 * Mock AI service for testing without API
 */
export class MockAIService {
  async iterateWithAI(request: AIIterationRequest): Promise<AIIterationResponse> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Return a simple variation (in real implementation, this would use semantic iterator as fallback)
    return {
      designSystem: {
        ...request.currentDesign,
        id: `ai-${Date.now()}`,
        name: `${request.currentDesign.name} (AI Modified)`,
        description: `AI-modified based on: ${request.instruction}`,
      },
      explanation: 'This is a mock response. Configure an AI API key to use real AI iteration.',
    };
  }

  async getAISuggestions(_design: DesignSystem): Promise<string[]> {
    await new Promise(resolve => setTimeout(resolve, 500));
    return [
      'Consider increasing contrast for better accessibility',
      'Typography scale could be more consistent',
      'Add more semantic color tokens',
    ];
  }
}

