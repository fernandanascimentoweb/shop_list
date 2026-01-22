import { useState } from 'react';
import { Text, Modal, View, TextInput, TouchableOpacity } from 'react-native';



type Props = {
  visible: boolean;
  onClose: () => void;
  onAdd: (name: string) => void;
};


export default function AddModal({ visible, onClose, onAdd}: Props ) {

  const [text, setText] = useState('');

  function handleAdd(){
    if (!text.trim()) return;
    onAdd(text);
    setText('');
    onClose();
  }

 return (
   <Modal visible={visible} transparent animationType="slide">
      <View style={{ flex: 1, justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.4)'}}>
        <View style={{ backgroundColor: '#fff',margin: 20, padding: 20, borderRadius: 10 }}>
          <Text style={{ fontSize: 18, marginBottom: 10 }}>
            Adicionar item ( Qtd + produto)
          </Text>

          <TextInput
            placeholder="Nome do item"
            value={text}
            onChangeText={setText}
            style={{
              borderWidth: 1,
              borderRadius: 8,
              padding: 10,
              marginBottom: 10,
              fontSize: 16,
            }}
          />

          <TouchableOpacity
            onPress={handleAdd}
            style={{
              backgroundColor: '#4CAF50',
              padding: 10,
              borderRadius: 8,
              marginBottom: 5
            }}
          >
            <Text style={{ color: '#fff', textAlign: 'center' }}>
              Incluir
            </Text>

          </TouchableOpacity>
          
          <TouchableOpacity onPress={onClose}>
            <Text style={{ textAlign: 'center', color: 'red' }}>
              Cancelar
            </Text>
          </TouchableOpacity>

        </View>
      </View>

   </Modal>
  );
}