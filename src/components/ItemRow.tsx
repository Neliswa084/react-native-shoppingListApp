import { View, Text, Pressable, StyleSheet } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useDispatch } from 'react-redux'
import { toggleItem } from '../redux/reducers/listItemSlice'
import type { ShoppingItem } from '../redux/reducers/listItemSlice'
import { colors } from '../theme'

export default function ItemRow({ item }: { item: ShoppingItem }) {
  const dispatch = useDispatch()

  return (
    <View style={styles.card}>
      <Pressable onPress={() => dispatch(toggleItem(item.id))}>
        <Ionicons
          name={item.checked ? 'checkbox' : 'square-outline'}
          size={28}
          color={colors.main}
        />
      </Pressable>

      <Text style={[styles.name, item.checked && styles.done]}>{item.name}</Text>
      <Text style={styles.quantity}>x {item.quantity}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
  },
  name: { flex: 1, fontSize: 16, color: colors.text, marginLeft: 12 },
  done: { textDecorationLine: 'line-through', color: colors.grey },
  quantity: { fontSize: 15, color: colors.grey },
})