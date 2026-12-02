import { View, Text, Button } from 'react-native'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from '../redux/store'
import { addItem } from '../redux/reducers/listItemSlice'

export default function Index() {
  const dispatch = useDispatch()
  const items = useSelector((state: RootState) => state.listItem.items)

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Items in store: {items.length}</Text>
      <Button title="Add test item" onPress={() => dispatch(addItem({ name: 'Milk', quantity: 2 }))} />
    </View>
  )
}