import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [companies, setCompanies] = useState([]);
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All");
  const [industry, setIndustry] = useState("All");
  const [sort, setSort] = useState("name-asc");
  const [loading, setLoading] = useState(true);

  // Pagination
  const [page, setPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    fetch("/companies.json")
      .then((res) => res.json())
      .then((data) => {
        setCompanies(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // Filter logic
  const filteredCompanies = companies
    .filter((c) => {
      const matchSearch = c.name.toLowerCase().includes(search.toLowerCase());
      const matchLocation = location === "All" || c.location === location;
      const matchIndustry = industry === "All" || c.industry === industry;
      return matchSearch && matchLocation && matchIndustry;
    })
    .sort((a, b) => {
      if (sort === "name-asc") return a.name.localeCompare(b.name);
      if (sort === "name-desc") return b.name.localeCompare(a.name);
      if (sort === "emp-asc") return a.employees - b.employees;
      if (sort === "emp-desc") return b.employees - a.employees;
      return 0;
    });

  // Pagination logic
  const totalPages = Math.ceil(filteredCompanies.length / itemsPerPage);
  const startIndex = (page - 1) * itemsPerPage;
  const displayedCompanies = filteredCompanies.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  // Dropdown options
  const locations = ["All", ...new Set(companies.map((c) => c.location))];
  const industries = ["All", ...new Set(companies.map((c) => c.industry))];

  return (
    <div className="App">
      <h1>Companies Directory</h1>

      {/* Filters Section */}
      <div className="filters">
        <input
          type="text"
          placeholder="Search by company name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={location} onChange={(e) => setLocation(e.target.value)}>
          {locations.map((loc) => (
            <option key={loc}>{loc}</option>
          ))}
        </select>

        <select value={industry} onChange={(e) => setIndustry(e.target.value)}>
          {industries.map((ind) => (
            <option key={ind}>{ind}</option>
          ))}
        </select>

        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="name-asc">Name A → Z</option>
          <option value="name-desc">Name Z → A</option>
          <option value="emp-asc">Employees ↑</option>
          <option value="emp-desc">Employees ↓</option>
        </select>
      </div>

      {/* Table Section */}
      {loading ? (
        <p>Loading companies...</p>
      ) : displayedCompanies.length === 0 ? (
        <p>No companies found.</p>
      ) : (
        <>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Location</th>
                <th>Industry</th>
                <th>Employees</th>
              </tr>
            </thead>
            <tbody>
              {displayedCompanies.map((c) => (
                <tr key={c.id}>
                  <td>{c.name}</td>
                  <td>{c.location}</td>
                  <td>{c.industry}</td>
                  <td>{c.employees}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          <div className="pagination">
            <button
              onClick={() => setPage(page - 1)}
              disabled={page === 1}
              className="page-btn"
            >
              Prev
            </button>
            <span>
              Page {page} of {totalPages}
            </span>
            <button
              onClick={() => setPage(page + 1)}
              disabled={page === totalPages}
              className="page-btn"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default App;
