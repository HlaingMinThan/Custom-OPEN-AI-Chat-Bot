import OpenAI from 'openai';
import Conversation from '../repositories/Conversation';
import template from './prompt.txt';
const client = new OpenAI({ apiKey: process.env.OPEN_AI_API_KEY });

const instructions = template;

const ChatService = {
   sendMessage: async (
      prompt: string,
      conversationId: string
   ): Promise<{
      id: string;
      message: string;
   }> => {
      let response = await client.responses.create({
         model: 'gpt-4o-mini',
         input: prompt,
         temperature: 0.2, // (not much creativity need for simple chat bot),
         max_output_tokens: 200,
         previous_response_id: Conversation.getLastResponseId(conversationId),
         instructions,
      });
      Conversation.setLastResponseId(conversationId, response.id);
      return {
         id: response.id,
         message: response.output_text,
      };
   },
};

export default ChatService;
