import { Card, Typography } from '@common/ui-kit';

const { Text } = Typography;

type StatisticCardProps = {
  description: string;
  value: string;
};

// TODO (savtsynov) сделать универсальный компонент добавить иконку в title
export const StatisticCard = ({ description, value }: StatisticCardProps) => {
  return (
    <Card title={value} variant="borderless">
      <Text type="secondary">{description}</Text>
    </Card>
  );
};
