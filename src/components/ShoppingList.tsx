import { View, Text, FlatList, StyleSheet } from 'react-native'
import { useSelector } from 'react-redux'
import type { RootState } from '../redux/store'
import ItemForm from './ItemForm'
import ItemRow from './ItemRow'
import { colors } from '../theme'

export default function ShoppingList() {
  const items = useSelector((state: RootState) => state.listItem.items)
  const bought = items.filter((i) => i.checked).length

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Shopping list</Text>
      <Text style={styles.count}>
        {bought} of {items.length} bought
      </Text>

      <ItemForm />

      <FlatList
        style={styles.list}
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ItemRow item={item} />}
        ListEmptyComponent={<Text style={styles.empty}>Your list is empty.</Text>}
        keyboardShouldPersistTaps="handled"
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: colors.background },
  title: { fontSize: 26, fontWeight: '700', color: colors.text },
  count: { fontSize: 14, color: colors.grey, marginTop: 2, marginBottom: 20 },
  list: { marginTop: 20 },
  empty: { textAlign: 'center', color: colors.grey },
})