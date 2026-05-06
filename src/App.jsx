import { useState, useEffect } from "react";

function SearchBar() {
const [query, setQuery] = useState("");
const [debouncedQuery , setDebouncedQuery] = useState("");
const [results, setResults] = useState([]);

useEffect(() => {
  const timer = setTimeout(() => {
    setDebouncedQuery(query);
  }, 1000);

  return () => {
    clearTimeout(timer);
  }
}, [query])

useEffect(() => {
  if (!debouncedQuery) return;

  const fetchData = async () => {
    try {
      const res = await fetch(
         `https://demo.dataverse.org/api/search?q=${debouncedQuery}`
      );
      const data = await res.json();

      setResults(data.data.items || []);
    } catch (err) {
      console.log(err)
    }
  }
  fetchData();
}, [debouncedQuery])

 return (
    <div style={{ padding: "20px" }}>

       <h1 style={{ marginBottom: "20px" }}>
        Live Debounced Search
      </h1>
      
      <input
        type="text"
        placeholder="Search..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ padding: "10px", width: "300px" }}
      />

      <div style={{ marginTop: "20px" }}>
        {results.map((item, index) => (
          <p key={index}>{item.name}</p>
        ))}
      </div>
    </div>
  );
}

export default SearchBar