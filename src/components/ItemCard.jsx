import { Card, Button } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';

export default function ItemCard({ data, onDelete }) {
  const title = data.title || data.name || "Comment";
  
  return (
    <Card 
      title={title} 
      extra={
        <Button 
          type="text" 
          danger 
          icon={<DeleteOutlined />} 
          onClick={() => onDelete(data.id)} 
        />
      }
      style={{ marginBottom: 16 }}
    >
      <p>{data.body || data.email}</p>
    </Card>
  );
}