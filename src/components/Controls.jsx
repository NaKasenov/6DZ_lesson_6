import { Radio } from 'antd';

export default function Controls({ currentCategory, onCategoryChange }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <Radio.Group 
        value={currentCategory} 
        onChange={(e) => onCategoryChange(e.target.value)}
        buttonStyle="solid"
      >
        <Radio.Button value="posts">Посты</Radio.Button>
        <Radio.Button value="users">Юзеры</Radio.Button>
        <Radio.Button value="comments">Комменты</Radio.Button>
      </Radio.Group>
    </div>
  );
}