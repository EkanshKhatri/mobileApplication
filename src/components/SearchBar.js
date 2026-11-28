import React from "react";
import { View, TextInput, StyleSheet, Platform } from "react-native";
import { colors } from "../theme/colors";

export default function SearchBar({ value, onChangeText, placeholder = "Search or start new chat" }) {
  return (
    <View style={styles.container}>
      <View style={styles.searchBox}>
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.textMuted}
          style={styles.input}
          autoCorrect={false}
          returnKeyType="search"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: colors.surface,
  },
  searchBox: {
    backgroundColor: colors.background,
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 40,
    justifyContent: "center",
  },
  input: {
    fontSize: 14,
    color: colors.textPrimary,
    padding: 0,
    margin: 0,
  },
});
