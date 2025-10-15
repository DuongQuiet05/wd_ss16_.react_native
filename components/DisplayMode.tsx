import React, { useMemo, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Mode = "list" | "grid";

export default function DisplayMode() {
  const [mode, setMode] = useState<Mode>("list");

  const data = useMemo(() => Array.from({ length: 20 }, (_, i) => i + 1), []);

  const renderItem = ({ item }: { item: number }) => {
    return (
      <View
        style={[
          styles.card,
          mode === "grid" ? styles.cardGrid : styles.cardList,
        ]}
      >
        <Text style={styles.cardText}>{item}</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.toggleWrap}>
        <TouchableOpacity
          style={[
            styles.toggleBtn,
            mode === "list" ? styles.toggleActive : styles.toggleInactive,
          ]}
          onPress={() => setMode("list")}
          activeOpacity={0.8}
        >
          <Text
            style={[
              styles.toggleText,
              mode === "list"
                ? styles.toggleTextActive
                : styles.toggleTextInactive,
            ]}
          >
            List mode
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.toggleBtn,
            mode === "grid" ? styles.toggleActive : styles.toggleInactive,
          ]}
          onPress={() => setMode("grid")}
          activeOpacity={0.8}
        >
          <Text
            style={[
              styles.toggleText,
              mode === "grid"
                ? styles.toggleTextActive
                : styles.toggleTextInactive,
            ]}
          >
            Grid mode
          </Text>
        </TouchableOpacity>
      </View>

      {/* List / Grid */}
      <FlatList
        data={data}
        key={mode}
        numColumns={mode === "grid" ? 2 : 1}
        keyExtractor={(n) => String(n)}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={mode === "grid" ? styles.gridRow : undefined}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#ffffff" },

  toggleWrap: {
    flexDirection: "row",
    backgroundColor: "#EFEFF0",
    borderRadius: 24,
    padding: 4,
    marginTop: 8,
    marginHorizontal: 16,
    alignSelf: "flex-start",
    gap: 8,
  },
  toggleBtn: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  toggleActive: {
    backgroundColor: "#0A84FF",
  },
  toggleInactive: {
    backgroundColor: "transparent",
  },
  toggleText: { fontWeight: "600" },
  toggleTextActive: { color: "#ffffff" },
  toggleTextInactive: { color: "#6B7280" },

  listContent: { paddingHorizontal: 16, paddingVertical: 12 },
  gridRow: { gap: 12 },
  card: {
    backgroundColor: "#EF4444",
    borderRadius: 12,
    paddingVertical: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  cardList: {
    width: "100%",
    paddingVertical: 22,
  },
  cardGrid: {
    flex: 1,
  },
  cardText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
});
