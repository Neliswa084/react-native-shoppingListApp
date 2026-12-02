import { SafeAreaView } from 'react-native-safe-area-context'
import ShoppingList from '../components/ShoppingList'

export default function HomeScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ShoppingList />
    </SafeAreaView>
  )
}