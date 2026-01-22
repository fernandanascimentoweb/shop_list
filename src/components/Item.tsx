import { Text, View, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ShoppingItem } from '../screens/Home';



type Props = {
  item: ShoppingItem;
  onCheck: (id: string) => void;
  onRemove: (id: string) => void;
};

export default function Item({ item, onCheck, onRemove}: Props) {
 
  return (
   <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20, }} >
      
      {/* check */}
      <TouchableOpacity onPress={() => onCheck(item.id)}>
        <Ionicons
          name={item.checked ? 'checkbox' : 'square-outline'}
          size={28}
          color="green"
        />
      </TouchableOpacity>

      {/* texto */}
      <Text
        style={{
          flex: 1,
          marginLeft: 10,
          fontSize: 18,
          textDecorationLine: item.checked ? 'line-through' : 'none'
        }}
      >
        {item.name}
      </Text>
      
      {/* remover */}
      <TouchableOpacity onPress={() => onRemove(item.id)}>
        <Ionicons name="trash" size={24} color="red" />
      </TouchableOpacity>


   </View>
  );
}