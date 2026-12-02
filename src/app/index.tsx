import { Text, View } from 'react-native'
import { useSelector } from 'react-redux'
import type { RootState } from '../../redux/store'

export default function Index() {
  const lists = useSelector((state: RootState) => state.list.lists)

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Lists in store: {lists.length}</Text>
    </View>
  )
}