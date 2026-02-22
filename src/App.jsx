import { useState, useEffect, useCallback } from "react";
import { Typography, Divider, App as AntdApp } from "antd";
import { fetchData } from "./api/placeholderApi";
import Controls from "./components/Controls";
import SearchBar from "./components/SearchBar";
import List from "./components/List";

const { Title } = Typography;

function App() {
  const [items, setItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("posts");
  const [loading, setLoading] = useState(false);

  const loadData = useCallback(async (cat) => {
    setLoading(true);
    setCategory(cat);
    setSearchTerm("");
    try {
      const data = await fetchData(cat);
      setItems(data || []);
    } catch (error) {
      console.error("Ошибка при загрузке данных:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData("posts");
  }, [loadData]);

  const filteredItems = items.filter((item) => {
    const text = (item.title || item.name || item.body || "").toLowerCase();
    return text.includes(searchTerm.toLowerCase());
  });

  const handleDelete = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <AntdApp>
      <div style={{ maxWidth: 800, margin: "40px auto", padding: "0 20px" }}>
        <Title level={2} style={{ textAlign: "center" }}>
          To-Do List
        </Title>
        <Divider />

        <Controls currentCategory={category} onCategoryChange={loadData} />

        <SearchBar value={searchTerm} onChange={setSearchTerm} />

        <List items={filteredItems} onDelete={handleDelete} loading={loading} />
      </div>
    </AntdApp>
  );
}

export default App;
