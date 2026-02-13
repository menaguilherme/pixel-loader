import PixelLoaderAnimated from "@/components/pixel-loader-animated";
import { PATTERNS } from "@/constants/pixel-patterns";
import { ScrollView, StyleSheet, Text, View } from "react-native";

const patternEntries = Object.entries(PATTERNS);

export default function Home() {
  return (
    <ScrollView style={styles.wrapper} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Pixel Loader</Text>
      <View style={styles.grid}>
        {patternEntries.map(([name, pattern]) => (
          <View key={name} style={styles.item}>
            <PixelLoaderAnimated
              pattern={pattern}
              interval={150}
              fadeInDuration={100}
              fadeOutDuration={500}
              pixelSize={24}
              gap={6}
              activeColor="#FD385E"
              inactiveColor="#1a1a1a"
            />
            <Text style={styles.label}>{name}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: "#000",
  },
  content: {
    paddingTop: 60,
    paddingBottom: 40,
    paddingHorizontal: 16,
  },
  title: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 32,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  item: {
    width: "30%",
    alignItems: "center",
    marginBottom: 28,
  },
  label: {
    color: "#888",
    fontSize: 11,
    marginTop: 8,
    textAlign: "center",
  },
});
