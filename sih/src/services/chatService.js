export const analyzeMessage = async (message) => {
  // This is a mock AI response function
  // In a real implementation, this would connect to a backend AI service
  const responses = [
    "I understand you're going through a difficult time. Would you like to tell me more about what's troubling you?",
    "That sounds challenging. How does this situation make you feel?",
    "I hear you. Have you tried talking to someone you trust about this?",
    "It's normal to feel this way. Would you like to explore some coping strategies together?",
    "Your feelings are valid. Let's work through this together.",
  ];

  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Return a random response
  return responses[Math.floor(Math.random() * responses.length)];
};