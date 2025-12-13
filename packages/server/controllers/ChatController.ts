import { Request, Response } from 'express';
import z from 'zod';
import ChatService from '../services/ChatService';

const chatSchema = z.object({
   prompt: z.string().trim().min(1).max(1000),
   conversationId: z.string().trim().min(1).max(1000),
});

const ChatController = {
   sendMessage: async (req: Request, res: Response) => {
      try {
         let result = chatSchema.safeParse(req.body);
         if (!result.success) {
            res.status(400).json({
               errors: result.error.flatten().fieldErrors,
            });
            return;
         }
         let { prompt, conversationId } = req.body;
         let response = await ChatService.sendMessage(prompt, conversationId);
         return res.json({
            message: response.message,
            conversationId: response.id,
         });
      } catch (e) {
         return res.status(500).json({
            message: 'failed to get response',
         });
      }
   },
};

export default ChatController;
