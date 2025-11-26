import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const chats = [
  {
    id: '1',
    name: 'Budi',
    lastMessage: 'Test1',
    avatar: 'https://i.pravatar.cc/150?u=budi',
  },
  {
    id: '2',
    name: 'Siti',
    lastMessage: 'Test2',
    avatar: 'https://i.pravatar.cc/150?u=siti',
  },
  {
    id: '3',
    name: 'Rizky',
    lastMessage: 'Test3',
    avatar: 'https://i.pravatar.cc/150?u=rizky',
  },
];

export default function ChatListScreen() {
  const navigation = useNavigation();

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: '700', marginBottom: 20 }}>
        Chats
      </Text>

      <FlatList
        data={chats}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() =>
              navigation.navigate('ChatDetail', {
                name: item.name,
                avatar: item.avatar,
              })
            }
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginBottom: 18,
            }}
          >
            <Image
              source={{ uri: item.avatar }}
              style={{
                width: 55,
                height: 55,
                borderRadius: 28,
                marginRight: 15,
              }}
            />

            <View>
              <Text style={{ fontSize: 17, fontWeight: '600' }}>
                {item.name}
              </Text>
              <Text style={{ fontSize: 14, color: '#666' }}>
                {item.lastMessage}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
