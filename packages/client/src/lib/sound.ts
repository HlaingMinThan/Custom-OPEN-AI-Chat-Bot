// Simple sound synthesizer using Web Audio API to avoid external dependencies

let audioContext: AudioContext | null = null;

const getAudioContext = () => {
   if (!audioContext) {
      audioContext = new (
         window.AudioContext || (window as any).webkitAudioContext
      )();
   }
   return audioContext;
};

export const playMessageSentSound = () => {
   try {
      const ctx = getAudioContext();
      if (ctx.state === 'suspended') {
         ctx.resume();
      }

      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      // "Pop" sound (frequency sweep up)
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(400, ctx.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(
         800,
         ctx.currentTime + 0.1
      );

      // Envelope (short fade out)
      gainNode.gain.setValueAtTime(0.1, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);

      oscillator.start();
      oscillator.stop(ctx.currentTime + 0.1);
   } catch (error) {
      console.error('Error playing sent sound:', error);
   }
};

export const playMessageReceivedSound = () => {
   try {
      const ctx = getAudioContext();
      if (ctx.state === 'suspended') {
         ctx.resume();
      }

      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      // "Ding" sound (steady tone with decay)
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(500, ctx.currentTime);

      // Envelope (longer fade out)
      gainNode.gain.setValueAtTime(0.1, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);

      oscillator.start();
      oscillator.stop(ctx.currentTime + 0.5);
   } catch (error) {
      console.error('Error playing received sound:', error);
   }
};
