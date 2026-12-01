import { ActivityIndicator, FlatList } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import type { MarketRepository } from '@features/Market/domain/repositories/MarketRepository';
import { assetsOptions } from '@features/Market/presentation/queries/assetsOptions';
import { Box, Button, Text } from '@shared/ui';
import CardAsset from '../components/CardAsset';
import { messages } from '@shared/i18n/messages';

const AssetsListContainer = ({
  repository,
}: {
  repository: MarketRepository;
}) => {
  const { data, isPending, isError, refetch, isFetching } = useQuery(
    assetsOptions(repository),
  );

  if (isPending) {
    return <ActivityIndicator accessibilityLabel={messages.assets.loading} />;
  }

  if (isError) {
    return (
      <Box padding="md" gap="md">
        <Text>{messages.assets.loadError}</Text>
        <Button
          disabled={isFetching}
          onPress={() => {
            void refetch();
          }}
        >
          {messages.common.retry}
        </Button>
      </Box>
    );
  }

  return (
    <Box flex={1} backgroundColor="background" padding="md">
      <FlatList
        data={data}
        keyExtractor={item => item.id}
        ListEmptyComponent={<Text>{messages.assets.empty}</Text>}
        renderItem={({ item }) => <CardAsset {...item} />}
      />
    </Box>
  );
};
export default AssetsListContainer;
