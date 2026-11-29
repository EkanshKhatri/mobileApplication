import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Switch,
  Pressable,
  ScrollView,
  Alert,
} from "react-native";
import { storageService } from "../services/storageService";
import { colors } from "../theme/colors";

export default function SettingsScreen() {
  const [notifications, setNotifications] = useState(true);
  const [readReceipts, setReadReceipts] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    const s = await storageService.getSettings();
    if (s) {
      if (s.notifications !== undefined) setNotifications(s.notifications);
      if (s.readReceipts !== undefined) setReadReceipts(s.readReceipts);
      if (s.darkMode !== undefined) setDarkMode(s.darkMode);
    }
  };

  const updateSetting = async (key, val, setter) => {
    setter(val);
    const s = (await storageService.getSettings()) || {};
    s[key] = val;
    await storageService.saveSettings(s);
  };

  const handleClearCache = async () => {
    Alert.alert(
      "Reset App Data",
      "Are you sure you want to reset cached conversations?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset",
          style: "destructive",
          onPress: async () => {
            await storageService.saveChats(null);
            Alert.alert("Success", "Cache cleared. Pull down on chat list to reload.");
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionHeader}>PREFERENCES</Text>
        <View style={styles.row}>
          <Text style={styles.label}>Notifications</Text>
          <Switch
            value={notifications}
            onValueChange={(v) => updateSetting("notifications", v, setNotifications)}
            thumbColor={notifications ? colors.secondary : "#f4f3f4"}
            trackColor={{ false: "#767577", true: colors.accent }}
          />
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Read Receipts</Text>
          <Switch
            value={readReceipts}
            onValueChange={(v) => updateSetting("readReceipts", v, setReadReceipts)}
            thumbColor={readReceipts ? colors.secondary : "#f4f3f4"}
            trackColor={{ false: "#767577", true: colors.accent }}
          />
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Dark Theme (Experimental)</Text>
          <Switch
            value={darkMode}
            onValueChange={(v) => updateSetting("darkMode", v, setDarkMode)}
            thumbColor={darkMode ? colors.secondary : "#f4f3f4"}
            trackColor={{ false: "#767577", true: colors.accent }}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionHeader}>STORAGE & DATA</Text>
        <Pressable
          style={styles.actionRow}
          onPress={handleClearCache}
          android_ripple={{ color: colors.ripple }}
        >
          <Text style={styles.actionLabel}>Clear Offline Cache</Text>
        </Pressable>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionHeader}>ABOUT</Text>
        <View style={styles.row}>
          <Text style={styles.label}>Version</Text>
          <Text style={styles.value}>1.0.0 (Expo Android)</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Author</Text>
          <Text style={styles.value}>Ekansh Khatri</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  section: {
    marginTop: 20,
    backgroundColor: colors.surface,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  sectionHeader: {
    fontSize: 12,
    fontWeight: "bold",
    color: colors.textMuted,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 6,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: colors.divider,
  },
  actionRow: {
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  label: {
    fontSize: 15,
    color: colors.textPrimary,
  },
  value: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  actionLabel: {
    fontSize: 15,
    color: colors.error,
    fontWeight: "500",
  },
});
