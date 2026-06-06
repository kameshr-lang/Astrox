import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RootNavigator } from './src/app/navigation/RootNavigator';
import { AppProviders } from './src/app/providers/AppProviders';

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { error: Error | null }
> {
  state = { error: null };
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <View style={styles.errorContainer}>
          <ScrollView>
            <Text style={styles.errorTitle}>Render Error</Text>
            <Text style={styles.errorText}>
              {(this.state.error as Error).message}
            </Text>
            <Text style={styles.errorText}>
              {(this.state.error as Error).stack}
            </Text>
          </ScrollView>
        </View>
      );
    }
    return this.props.children;
  }
}

function App() {
  return (
    <ErrorBoundary>
      <GestureHandlerRootView style={styles.root}>
        <SafeAreaProvider>
          <AppProviders>
            <RootNavigator />
          </AppProviders>
        </SafeAreaProvider>
      </GestureHandlerRootView>
    </ErrorBoundary>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  errorContainer: { flex: 1, padding: 20, backgroundColor: '#fff' },
  errorTitle: { fontSize: 18, fontWeight: 'bold', color: 'red', marginBottom: 10 },
  errorText: { fontSize: 12, color: '#333', marginBottom: 8 },
});

export default App;
