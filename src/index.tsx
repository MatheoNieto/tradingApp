import { ThemeProvider } from '@shopify/restyle';
import { ScrollView, StatusBar, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Box, Text, theme } from '@shared/ui';

export function Application() {
  return (
    <SafeAreaProvider>
      <ThemeProvider theme={theme}>
        <StatusBar barStyle="dark-content" />
        <Box flex={1} backgroundColor="background">
          <SafeAreaView style={styles.safeArea}>
            <ScrollView>
              <Box
                padding={{ phone: 'md', tablet: 'xl' }}
                gap="lg"
                width="100%"
                maxWidth={960}
                alignSelf="center"
              >
                <Box gap="sm">
                  <Text variant="caption" color="primary" fontWeight="600">
                    TRADING APP LAB
                  </Text>
                  <Text variant="heading" accessibilityRole="header">
                    Your trading lab
                  </Text>
                  <Text variant="body" color="textSecondary">
                    A space to learn how trading applications work.
                  </Text>
                </Box>
                <Box variant="card" gap="sm">
                  <Text variant="body" fontWeight="600">
                    Built for learning
                  </Text>
                  <Text>
                    Explore market data, portfolios, and orders as the lab
                    grows.
                  </Text>
                  <Text variant="caption">
                    Trading features are planned and are not connected yet.
                  </Text>
                </Box>
              </Box>
            </ScrollView>
          </SafeAreaView>
        </Box>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({ safeArea: { flex: 1 } });
