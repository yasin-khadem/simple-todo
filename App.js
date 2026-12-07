import { useState } from 'react';
import { View, Text, TextInput, Button, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

export default function App() {
  const [text, setText] = useState('');
  const [todos, setTodos] = useState([]);

  const add = () => {
    if (!text.trim()) return;
    setTodos([...todos, { id: Date.now().toString(), title: text, done: false }]);
    setText('');
  };
  const toggle = (id) => setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const remove = (id) => setTodos(todos.filter(t => t.id !== id));

  return (
    <View style={s.c}>
      <Text style={s.h}>Todo</Text>
      <View style={s.row}>
        <TextInput style={s.i} value={text} onChangeText={setText} placeholder="New task" />
        <Button title="Add" onPress={add} />
      </View>
      <FlatList
        data={todos}
        keyExtractor={t => t.id}
        renderItem={({ item }) => (
          <View style={s.row}>
            <TouchableOpacity style={{ flex: 1 }} onPress={() => toggle(item.id)}>
              <Text style={item.done && s.done}>{item.title}</Text>
            </TouchableOpacity>
            <Button title="X" onPress={() => remove(item.id)} />
          </View>
        )}
      />
    </View>
  );
}

const s = StyleSheet.create({
  c: { flex: 1, padding: 20, paddingTop: 60 },
  h: { fontSize: 28, marginBottom: 16 },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  i: { flex: 1, borderWidth: 1, padding: 8, marginRight: 8 },
  done: { textDecorationLine: 'line-through', color: 'gray' },
});