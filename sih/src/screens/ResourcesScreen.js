import React, { useState } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Card, Title, Paragraph, Button, Searchbar } from 'react-native-paper';

const ResourcesScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const resources = [
    {
      id: 1,
      title: 'Stress Management Guide',
      description: 'Learn effective techniques to manage academic stress',
      type: 'PDF',
      language: 'English',
    },
    {
      id: 2,
      title: 'Meditation Basics',
      description: 'Simple meditation exercises for beginners',
      type: 'Video',
      language: 'Hindi',
    },
    {
      id: 3,
      title: 'Sleep Hygiene',
      description: 'Tips for better sleep quality',
      type: 'Audio',
      language: 'English',
    },
    {
      id: 4,
      title: 'Anxiety Management',
      description: 'Understanding and coping with anxiety',
      type: 'PDF',
      language: 'Tamil',
    },
  ];

  return (
    <View style={styles.container}>
      <Searchbar
        placeholder="Search resources..."
        onChangeText={setSearchQuery}
        value={searchQuery}
        style={styles.searchBar}
      />
      <ScrollView>
        {resources.map(resource => (
          <Card key={resource.id} style={styles.card}>
            <Card.Content>
              <Title>{resource.title}</Title>
              <Paragraph>{resource.description}</Paragraph>
              <View style={styles.tags}>
                <Button mode="outlined" compact>
                  {resource.type}
                </Button>
                <Button mode="outlined" compact style={styles.languageTag}>
                  {resource.language}
                </Button>
              </View>
            </Card.Content>
            <Card.Actions>
              <Button>View</Button>
              <Button>Download</Button>
            </Card.Actions>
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
  searchBar: {
    margin: 16,
  },
  card: {
    margin: 16,
    marginTop: 0,
  },
  tags: {
    flexDirection: 'row',
    marginTop: 8,
  },
  languageTag: {
    marginLeft: 8,
  },
});

export default ResourcesScreen;