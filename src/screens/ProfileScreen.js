import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Avatar from "../components/Avatar";
import { colors } from "../theme/colors";

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.headerCard}>
        <Avatar text="EK" name="Ekansh Khatri" size={90} />
        <Text style={styles.name}>Ekansh Khatri</Text>
        <Text style={styles.status}>Available • Building on Expo</Text>
      </View>

      <View style={styles.infoCard}>
        <View style={styles.item}>
          <Text style={styles.itemLabel}>Phone Number</Text>
          <Text style={styles.itemValue}>+91 98765 43210</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.item}>
          <Text style={styles.itemLabel}>Username</Text>
          <Text style={styles.itemValue}>@ekanshkhatri</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.item}>
          <Text style={styles.itemLabel}>Bio</Text>
          <Text style={styles.itemValue}>Mobile App Developer with React Native & Expo</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
  },
  headerCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
    marginBottom: 16,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    color: colors.textPrimary,
    marginTop: 12,
  },
  status: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 4,
  },
  infoCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    paddingVertical: 8,
    elevation: 2,
  },
  item: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  itemLabel: {
    fontSize: 12,
    color: colors.textMuted,
    marginBottom: 4,
  },
  itemValue: {
    fontSize: 15,
    color: colors.textPrimary,
    fontWeight: "500",
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.divider,
    marginHorizontal: 16,
  },
});
