import { useEffect } from 'react'
import { View, Text, FlatList, StyleSheet } from 'react-native'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from '../redux/store'
import { clearMessage ,setItems} from '../redux/reducers/listItemSlice'
import ItemForm from './ItemForm'
import ItemRow from './ItemRow'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { colors } from '../theme'


export default function ShoppingList() {
  const dispatch = useDispatch()
  const items = useSelector((state: RootState) => state.listItem.items)
  const message = useSelector((state: RootState) => state.listItem.message)
  const loaded = useSelector((state: RootState) => state.listItem.loaded)
  const bought = items.filter((i) => i.checked).length



// when the app opens, load the saved items into the store
useEffect(() => {
  async function loadItems() {
    const saved = await AsyncStorage.getItem('shopping_items')
    dispatch(setItems(saved ? JSON.parse(saved) : []))
  }
  loadItems()
}, [])

// every time the items change, save them
useEffect(() => {
  if (loaded) {
    AsyncStorage.setItem('shopping_items', JSON.stringify(items))
  }
}, [items, loaded])

  // hide the message after 2 seconds
  useEffect(() => {
    if (!message) return
    const timer = setTimeout(() => dispatch(clearMessage()), 2000)
    return () => clearTimeout(timer)
  }, [message])

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Shopping list</Text>
      <Text style={styles.count}>
        {bought} of {items.length} bought
      </Text>

      {message ? (
        <View style={styles.banner}>
          <Text style={styles.bannerText}>{message}</Text>
        </View>
      ) : null}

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
  count: { fontSize: 14, color: colors.grey, marginTop: 2, marginBottom: 14 },
  banner: {
    backgroundColor: colors.soft,
    borderRadius: 8,
    padding: 10,
    marginBottom: 14,
  },
  bannerText: { color: colors.main, fontSize: 14 },
  list: { marginTop: 20 },
  empty: { textAlign: 'center', color: colors.grey },
})