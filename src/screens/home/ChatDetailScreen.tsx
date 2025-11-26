import {
  View,
  Text,
  Image,
  FlatList,
  TextInput,
  TouchableOpacity,
  useColorScheme,
} from 'react-native';
import { useState } from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { KeyboardControllerView } from 'react-native-keyboard-controller';
import { useNavigation } from '@react-navigation/native';

export default function ChatDetailScreen({ route }) {
  const { name, avatar } = route.params;
  const navigation = useNavigation();
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';

  const [messages, setMessages] = useState([
    { id: '1', text: 'Halo!', sender: 'them' },
    { id: '2', text: 'Iya ada apa?', sender: 'me' },
    { id: '3', text: 'Besok jadi kan?', sender: 'them' },
    { id: '4', text: 'Jadi dong!', sender: 'me' },
  ]);

  const colors = {
    background: isDark ? '#212121' : '#fff',
    bubbleMe: isDark ? '#4CAF50' : '#DCF8C6',
    bubbleThem: isDark ? '#333' : '#E5E5EA',
    text: isDark ? '#fff' : '#000',
    inputBg: isDark ? '#333' : '#f2f2f2',
    placeholder: isDark ? '#aaa' : '#777',
  };

  const [input, setInput] = useState('');

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages(prev => [
      ...prev,
      { id: Date.now().toString(), text: input, sender: 'me' },
    ]);
    setInput('');
  };

  const renderItem = ({ item }) => (
    <View
      style={{
        alignSelf: item.sender === 'me' ? 'flex-end' : 'flex-start',
        backgroundColor:
          item.sender === 'me' ? colors.bubbleMe : colors.bubbleThem,
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderRadius: 18,
        marginVertical: 4,
        maxWidth: '75%',
      }}
    >
      <Text
        style={{
          color: item.sender === 'me' ? '#fff' : colors.text,
          fontSize: 15,
        }}
      >
        {item.text}
      </Text>
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      {/* HEADER */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          padding: 15,
          borderBottomWidth: 1,
          borderBottomColor: isDark ? '#444' : '#ddd',
        }}
      >
        {/* BACK BUTTON */}
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon
            name="chevron-left"
            size={30}
            color={colors.text}
            style={{ marginRight: 5 }}
          />
        </TouchableOpacity>

        <Image
          source={{ uri: avatar }}
          style={{ width: 45, height: 45, borderRadius: 22.5, marginRight: 12 }}
        />
        <Text style={{ fontSize: 18, fontWeight: '600', color: colors.text }}>
          {name}
        </Text>
      </View>

      {/* LIST */}
      <FlatList
        data={messages}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 15 }}
      />

      <KeyboardControllerView
        style={{
          flexDirection: 'row',
          padding: 10,
          borderTopWidth: 1,
          borderTopColor: isDark ? '#444' : '#ddd',
          backgroundColor: colors.background,
          alignItems: 'center',
        }}
      >
        <TextInput
          value={input}
          onChangeText={setInput}
          placeholder="Ketik pesan..."
          placeholderTextColor={colors.placeholder}
          style={{
            flex: 1,
            backgroundColor: colors.inputBg,
            paddingHorizontal: 15,
            paddingVertical: 10,
            borderRadius: 20,
            color: colors.text,
            fontSize: 16,
          }}
        />

        <TouchableOpacity onPress={sendMessage} style={{ marginLeft: 10 }}>
          <Icon name="send" size={26} color={isDark ? '#90caf9' : '#007AFF'} />
        </TouchableOpacity>
      </KeyboardControllerView>
    </View>
  );
}
