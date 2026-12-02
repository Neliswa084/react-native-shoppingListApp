import { useState } from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { useDispatch } from 'react-redux'
import { addItem } from '../redux/reducers/listItemSlice'
import Input from './Input'
import Button from './Button'
import { colors } from '../theme'

export default function ItemForm() {
  const dispatch = useDispatch()
  const [name, setName] = useState('')
  const [quantity, setQuantity] = useState('1')
  const [error, setError] = useState('')

  function handleAdd() {
    const amount = Number(quantity)

    if (!name.trim()) {
      setError('Please enter an item name.')
      return
    }
    if (!Number.isInteger(amount) || amount < 1) {
      setError('Quantity must be a whole number, 1 or more.')
      return
    }

    dispatch(addItem({ name: name.trim(), quantity: amount }))
    setName('')
    setQuantity('1')
    setError('')
  }

  return (
    <View>
      <View style={styles.row}>
        <View style={styles.nameBox}>
          <Input
            label="Item"
            value={name}
            onChangeText={setName}
            placeholder="e.g. Milk"
            autoCapitalize="sentences"
          />
        </View>
        <View style={styles.quantityBox}>
          <Input
            label="Quantity"
            value={quantity}
            onChangeText={setQuantity}
            keyboardType="number-pad"
          />
        </View>
      </View>

      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Button title="Add item" onPress={handleAdd} />
    </View>
  )
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 10 },
  nameBox: { flex: 1 },
  quantityBox: { width: 90 },
  error: { color: colors.red, marginBottom: 6 },
})