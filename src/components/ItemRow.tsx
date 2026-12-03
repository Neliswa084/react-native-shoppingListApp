import { useState } from 'react'
import { View, Text, Pressable, StyleSheet } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useDispatch } from 'react-redux'
import { toggleItem, editItem, deleteItem } from '../redux/reducers/listItemSlice'
import type { ShoppingItem } from '../redux/reducers/listItemSlice'
import Input from './Input'
import { colors } from '../theme'

export default function ItemRow({ item }: { item: ShoppingItem }) {
  const dispatch = useDispatch()
  const [editing, setEditing] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [newName, setNewName] = useState(item.name)
  const [newQuantity, setNewQuantity] = useState(String(item.quantity))
  const [error, setError] = useState('')

  function handleSave() {
    const amount = Number(newQuantity)

    if (!newName.trim()) {
      setError('The item name cannot be empty.')
      return
    }
    if (!Number.isInteger(amount) || amount < 1) {
      setError('Quantity must be a whole number, 1 or more.')
      return
    }

    dispatch(editItem({ id: item.id, name: newName.trim(), quantity: amount }))
    setError('')
    setEditing(false)
  }

  function handleCancel() {
    setNewName(item.name)
    setNewQuantity(String(item.quantity))
    setError('')
    setEditing(false)
  }

  return (
    <View style={styles.card}>
      <View style={styles.top}>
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

      {editing ? (
        <View style={styles.bottom}>
          <Input label="Item" value={newName} onChangeText={setNewName} autoCapitalize="sentences" />
          <Input
            label="Quantity"
            value={newQuantity}
            onChangeText={setNewQuantity}
            keyboardType="number-pad"
          />
          {error ? <Text style={styles.error}>{error}</Text> : null}
          <View style={styles.row}>
            <Pressable style={[styles.button, styles.mainFill]} onPress={handleSave}>
              <Text style={styles.whiteText}>Save</Text>
            </Pressable>
            <Pressable style={styles.button} onPress={handleCancel}>
              <Text style={styles.buttonText}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      ) : deleting ? (
        <View style={[styles.bottom, styles.row]}>
          <Text style={styles.question}>Delete this item?</Text>
          <Pressable style={[styles.button, styles.redFill]} onPress={() => dispatch(deleteItem(item.id))}>
            <Text style={styles.whiteText}>Yes</Text>
          </Pressable>
          <Pressable style={styles.button} onPress={() => setDeleting(false)}>
            <Text style={styles.buttonText}>Cancel</Text>
          </Pressable>
        </View>
      ) : (
        <View style={[styles.bottom, styles.row]}>
          <Pressable style={[styles.button, styles.mainOutline]} onPress={() => setEditing(true)}>
            <Ionicons name="pencil-outline" size={16} color={colors.main} />
            <Text style={styles.mainText}>Edit</Text>
          </Pressable>
          <Pressable style={[styles.button, styles.redOutline]} onPress={() => setDeleting(true)}>
            <Ionicons name="trash-outline" size={16} color={colors.red} />
            <Text style={styles.redText}>Delete</Text>
          </Pressable>
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
  },
  top: { flexDirection: 'row', alignItems: 'center' },
  name: { flex: 1, fontSize: 16, color: colors.text, marginLeft: 12 },
  done: { textDecorationLine: 'line-through', color: colors.grey },
  quantity: { fontSize: 15, color: colors.grey },
  bottom: { marginTop: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  question: { fontSize: 14, color: colors.text, marginRight: 4 },
  error: { color: colors.red, marginBottom: 8 },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  buttonText: { fontSize: 14, color: colors.text },
  mainOutline: { borderColor: colors.main },
  mainText: { fontSize: 14, color: colors.main },
  mainFill: { backgroundColor: colors.main, borderColor: colors.main },
  redOutline: { borderColor: colors.red },
  redText: { fontSize: 14, color: colors.red },
  redFill: { backgroundColor: colors.red, borderColor: colors.red },
  whiteText: { fontSize: 14, color: '#fff' },
})