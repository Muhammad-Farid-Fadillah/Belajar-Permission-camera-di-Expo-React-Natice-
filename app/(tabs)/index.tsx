import { CameraView, useCameraPermissions } from "expo-camera";
import { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [openCamera, setOpenCamera] = useState(false);

  if (!permission) {
    return <Text>...</Text>;
  }

  if (!permission.granted) {
    return (
      <SafeAreaProvider>
        <SafeAreaView style={styles.container}>
          <Text style={styles.item}>Try permissions</Text>
          <Button title="Request Permission" onPress={requestPermission} />
        </SafeAreaView>
      </SafeAreaProvider>
    );
  }

  if (!openCamera) {
    return (
      <SafeAreaProvider>
        <SafeAreaView style={styles.container}>
          <Text style={styles.item}>Test Permission Dulu</Text>
          <Button title="Buka Kamera" onPress={() => setOpenCamera(true)} />
        </SafeAreaView>
      </SafeAreaProvider>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <CameraView style={{ flex: 1 }} />
      <Button title="Tutup Kamera" onPress={() => setOpenCamera(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 150,
    backgroundColor: "#ecf0f1",
  },
  item: {
    marginBottom: 20,
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
});
