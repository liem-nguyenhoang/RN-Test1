import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

type State = { hasError: boolean; error?: any };
export default class ErrorBoundary extends React.Component<React.PropsWithChildren, State> {
  constructor(props: any){
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(error: any) {
    return { hasError: true, error };
  }
  onRetry = () => this.setState({ hasError: false, error: undefined });
  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.wrap}>
          <Text style={styles.title}>Something went wrong</Text>
          <Text selectable>{String(this.state.error)}</Text>
          <Button title="Try again" onPress={this.onRetry} />
        </View>
      );
    }
    return this.props.children;
  }
}
const styles = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 12 },
  title: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
});
