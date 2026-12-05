import { CameraView, useCameraPermissions, BarcodeScanningResult } from 'expo-camera'
import { useState } from 'react'
import { Button, StyleSheet, Text, View } from 'react-native'

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState<boolean>(false)
  const [barcode, setBarcode] = useState<string | null>(null)

  if (!permission) {
    return <View />
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>We need your permission to show the camera</Text>
        <Button onPress={requestPermission} title="grant permission" />
      </View>
    )
  }

  const handleBarcodeScanned = (scanningResult: BarcodeScanningResult): void => {
    setScanned(true)
    setBarcode(scanningResult.data)
  }

  return (
    <View style={styles.container}>
      <CameraView style={styles.camera}
        barcodeScannerSettings={{ barcodeTypes: ['ean13', 'ean8'] }}
        onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
      />
      {barcode && (
        <View style={styles.buttonContainer}>
          <Text style={styles.text}>Barcode: {barcode}</Text>
          <Button onPress={() => { setBarcode(null); setScanned(false) }} title="SCAN AGAIN" />
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  message: {
    textAlign: 'center',
    paddingBottom: 10,
  },
  camera: {
    flex: 1,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 64,
    flexDirection: 'column',
    alignItems: 'center',
    backgroundColor: '#070707',
    alignSelf: 'center',
    paddingHorizontal: 64,
    padding: 20,
    borderRadius: 12,
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 12,
  },
})
