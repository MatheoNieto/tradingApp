import type { MarketRepository } from '@features/Market/domain/repositories/MarketRepository';
import AssetsListContainer from '../containers/AssetsList';

const AssetsListScreen = ({
  repository,
}: {
  repository: MarketRepository;
}) => {
  return <AssetsListContainer repository={repository} />;
};

export default AssetsListScreen;
