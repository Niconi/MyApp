import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  useColorScheme,
} from 'react-native';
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

export default function HomeScreen() {
  const navigation = useNavigation<any>();
  const scheme = useColorScheme();

  const isDark = scheme === 'dark';

  const colors = {
    background: isDark ? '#212121' : '#fff',
    text: isDark ? '#fff' : '#000',
    subtext: isDark ? '#aaa' : '#666',
    divider: isDark ? '#fff' : '#e5e5e5',
  };

  const renderItem = ({ item }: any) => (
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
        paddingVertical: 7,
      }}
    >
      <Image
        source={{ uri: item.avatar }}
        style={{
          width: 55,
          height: 55,
          borderRadius: 27.5,
          marginRight: 15,
        }}
      />

      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text }}>
          {item.name}
        </Text>
        <Text style={{ fontSize: 14, color: colors.subtext, marginTop: 1 }}>
          {item.lastMessage}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View
      style={{
        flex: 1,
        paddingLeft: 20,
        paddingTop: 10,
        backgroundColor: colors.background,
      }}
    >
      <FlatList
        data={chats}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        ItemSeparatorComponent={() => (
          <View
            style={{
              height: 0.3,
              backgroundColor: colors.divider,
              marginLeft: 70,
            }}
          />
        )}
      />
    </View>
  );
}
