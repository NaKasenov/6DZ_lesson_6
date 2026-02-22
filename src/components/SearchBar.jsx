import { Input } from 'antd';

export default function SearchBar({ value, onChange }) {
  return (
    <Input 
      placeholder="Поиск по названию..." 
      value={value} 
      onChange={(e) => onChange(e.target.value)} 
      style={{ marginBottom: 20 }}
      allowClear
    />
  );
}