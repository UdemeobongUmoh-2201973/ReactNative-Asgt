import React, { useState } from "react";
import { View, Text, TextInput, Button, FlatList, StyleSheet } from "react-native";

const BudgetApp = () => {
  const [amount, setAmount] = useState("");
  const [expenses, setExpenses] = useState<number[]>([]);

  const addExpense = () => {
    const value = parseFloat(amount);
    if (!isNaN(value)) {
      setExpenses([...expenses, value]);
      setAmount("");
    }
  };

  const total = expenses.reduce((sum, item) => sum + item, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Budget App</Text>

      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="Enter amount"
        value={amount}
        onChangeText={setAmount}
      />

      <Button title="Add Expense" onPress={addExpense} />

      <FlatList
        data={expenses}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item }) => <Text>₦{item}</Text>}
      />

      <Text style={styles.total}>Total: ₦{total}</Text>
    </View>
  );
};

export default BudgetApp;

const styles = StyleSheet.create({
  container: { padding: 20, marginTop: 40 },
  title: { fontSize: 22, marginBottom: 10, textAlign: "center" },
  input: { borderWidth: 1, padding: 10, marginBottom: 10 },
  total: { fontSize: 18, marginTop: 10 }
});
