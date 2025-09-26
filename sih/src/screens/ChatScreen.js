import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { TextInput, Button, Surface, Text } from 'react-native-paper';

const ChatScreen = () => {
  const [message, setMessage] = useState('');
  const [chat, setChat] = useState([
    { id: 1, text: 'Hello! How can I help you today?', isBot: true },
  ]);

  const handleSend = () => {
    if (message.trim()) {
      setChat([...chat, { id: chat.length + 1, text: message, isBot: false }]);
      setMessage('');
      
      // Simulate AI response
      setTimeout(() => {
        setChat(currentChat => [
          ...currentChat,
          { 
            id: currentChat.length + 1, 
            text: "I understand you're going through a tough time. Let's work through this together. Would you like to tell me more about what's bothering you?",
            isBot: true 
          }
        ]);
      }, 1000);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.chatContainer}>
        {chat.map(msg => (
          <Surface 
            key={msg.id} 
            style={[
              styles.message,
              msg.isBot ? styles.botMessage : styles.userMessage
            ]}
          >
            <Text>{msg.text}</Text>
          </Surface>
        ))}
      </ScrollView>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={message}
          onChangeText={setMessage}
          placeholder="Type your message..."
          mode="outlined"
        />
        <Button mode="contained" onPress={handleSend}>
          Send
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  chatContainer: {
    flex: 1,
    padding: 16,
  },
  message: {
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    maxWidth: '80%',
    elevation: 2,
  },
  botMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#fff',
  },
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#6200ee',
  },
  inputContainer: {
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    marginRight: 8,
  },
});

export default ChatScreen;