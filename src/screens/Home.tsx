import { useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Item from '../components/Item';
import AddModal from '../components/AddModal';



export type ShoppingItem = {
    id: string,
    name: string,
    checked: boolean,
};

export function Home() {

    const [items, setItems] = useState<ShoppingItem[]>([]);
    const [search, setSearch] = useState('');
    const [modalVisible, setModalVisible] = useState(false);

    function addItem(name: string) {
        setItems(prev => [
            ...prev,
            { id: Date.now().toString(), name, checked: false }
        ]);
    }

    function toggleCheck(id: string) {
        setItems(prev => 
            prev.map(item =>
                item.id === id ? {...item, checked: !item.checked } : item
            )
        );
    }

    function removeItem(id: string) {
        setItems(prev => prev.filter(item => item.id !== id ));
    }

    const filteredItems = items.filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase())
    );

 return (
   <View style={{ flex:1, padding: 20 }}>

        <Text style={{ fontSize: 28, fontWeight: 'bold', marginBottom: 30, marginTop: 50 }}>
            Lista de Compras 🛒
        </Text>
    
    <TextInput 
        placeholder='Pesquisar item...'
        value={search}
        onChangeText={setSearch}
        style={{ borderWidth: 1, borderRadius: 8, padding: 10, marginBottom: 35 }}        
    />

    <FlatList
        data={filteredItems}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <Item
            item={item}
            onCheck={toggleCheck}
            onRemove={removeItem}
          />
        )}
      />

    <View style={{ flexDirection: 'row', justifyContent: 'center', padding: 10, borderTopWidth: 1 }}>
        <TouchableOpacity 
            onPress={()=> setModalVisible(true)}
            style={{
            backgroundColor: '#4CAF50',
            padding: 15,
            borderRadius: 50,
            marginBottom: 50,
          }}
        >
            <Ionicons name="add" size={30} color="#fff" />

        </TouchableOpacity>
    </View>
    
    <AddModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onAdd={addItem}
      />



   </View>
  );
}