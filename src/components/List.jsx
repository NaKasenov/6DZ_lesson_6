import { List as AntList } from 'antd';
import ItemCard from './ItemCard';

export default function List({ items, onDelete }) {
  return (
    <AntList
      dataSource={items}
      renderItem={(item) => (
        <ItemCard data={item} onDelete={onDelete} />
      )}
      locale={{ emptyText: 'Данных нет' }}
    />
  );
}