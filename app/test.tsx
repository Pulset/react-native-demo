import { StyleSheet, Text, View } from 'react-native';

export default function WorkModeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.footerText}>Current Mode: 123123</Text>
      <Text style={styles.footerSubtext}>
        Work mode determines how your camera operates and saves power
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  footerText: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  footerSubtext: {
    fontSize: 13,
    opacity: 0.6,
    textAlign: 'center',
  },
});
