import React, { useState } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Card, Title, Paragraph, Button, Divider, Avatar, TextInput } from 'react-native-paper';

const CommunityScreen = () => {
  const [newPost, setNewPost] = useState('');

  const posts = [
    {
      id: 1,
      author: 'Anonymous Student',
      content: 'Feeling overwhelmed with assignments. Any tips on managing academic stress?',
      likes: 5,
      comments: 2,
    },
    {
      id: 2,
      author: 'Peer Mentor',
      content: 'Remember to take breaks and practice self-care. Breaking down tasks into smaller chunks can help!',
      likes: 8,
      comments: 3,
    },
  ];

  return (
    <View style={styles.container}>
      <Card style={styles.newPostCard}>
        <Card.Content>
          <TextInput
            placeholder="Share your thoughts..."
            value={newPost}
            onChangeText={setNewPost}
            multiline
            mode="outlined"
          />
          <Button 
            mode="contained" 
            onPress={() => {
              // Handle new post
              setNewPost('');
            }}
            style={styles.postButton}
          >
            Post
          </Button>
        </Card.Content>
      </Card>

      <ScrollView>
        {posts.map(post => (
          <Card key={post.id} style={styles.postCard}>
            <Card.Content>
              <View style={styles.authorContainer}>
                <Avatar.Text size={40} label={post.author[0]} />
                <Title style={styles.author}>{post.author}</Title>
              </View>
              <Paragraph style={styles.content}>{post.content}</Paragraph>
              <Divider style={styles.divider} />
              <View style={styles.actions}>
                <Button icon="heart-outline">
                  {post.likes}
                </Button>
                <Button icon="comment-outline">
                  {post.comments}
                </Button>
                <Button icon="share-outline">
                  Share
                </Button>
              </View>
            </Card.Content>
          </Card>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  newPostCard: {
    margin: 16,
  },
  postButton: {
    marginTop: 8,
    alignSelf: 'flex-end',
  },
  postCard: {
    margin: 16,
    marginTop: 0,
  },
  authorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  author: {
    marginLeft: 12,
  },
  content: {
    fontSize: 16,
    marginBottom: 12,
  },
  divider: {
    marginVertical: 12,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
});

export default CommunityScreen;