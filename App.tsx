import { StyleSheet, Text, View } from "react-native";
import { html } from "react-strict-dom";

export default function App() {
  return (
    <View style={styles.container}>
      <Text>_</Text>

      <html.div role="heading" aria-level={1}>
        RSD div without "onClick" prop
      </html.div>
      <html.div role="heading" onClick={() => {}}>
        RSD div with "onClick" prop
      </html.div>

      <View role="heading">
        <Text>RN View without "accessible" prop</Text>
      </View>

      <View role="heading" accessible>
        <Text>RN View with "accessible" prop</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
