import React, { memo, useState } from 'react';
import './Healthcare.modules.css';

const DOCTOR_DIRECTORY = [
  {
    name: 'Dr. Priya Mehta',
    department: 'ortho',
    label: 'Orthopedics — Orthopedic Surgeon',
    keywords: 'orthopedic bone joint sports surgery priya mehta',
  },
  {
    name: 'Dr. Neha Verma',
    department: 'cardio',
    label: 'Cardiology — Heart Specialist',
    keywords: 'cardiology heart specialist neha verma',
  },
  {
    name: 'Dr. Neha Verma',
    department: 'neuro',
    label: 'Neurology — Neurological Disorders',
    keywords: 'neurology neurological disorders brain nerve neha verma',
  },
];

function Healthcare() {
  const [department, setDepartment] = useState('');
  const [keyword, setKeyword] = useState('');
  const [searchResult, setSearchResult] = useState(null);

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmedKeyword = keyword.trim().toLowerCase();

    if (!department && !trimmedKeyword) {
      setSearchResult({
        type: 'info',
        text: 'Please select a department or enter a keyword to search.',
      });
      return;
    }

    const matches = DOCTOR_DIRECTORY.filter((doc) => {
      const deptMatch = !department || doc.department === department;
      const keywordMatch =
        !trimmedKeyword ||
        doc.name.toLowerCase().includes(trimmedKeyword) ||
        doc.label.toLowerCase().includes(trimmedKeyword) ||
        doc.keywords.includes(trimmedKeyword);
      return deptMatch && keywordMatch;
    });

    if (matches.length === 0) {
      setSearchResult({
        type: 'info',
        text: 'No matching specialists found. Try Orthopedics, Cardiology, or Neurology.',
      });
      return;
    }

    const summary = matches.map((m) => `${m.name} (${m.label})`).join(' • ');
    setSearchResult({
      type: 'match',
      text: `Available Specialist: ${summary}`,
    });
  };

  return (
    <div id="find-doctor">
      <h2 className="find-doctor-label">FIND A DOCTOR</h2>

      <h1 className="display-heading find-doctor-title">Find A Healthcare</h1>
      <h1 className="display-heading">Professionals</h1>

      <p>
        Your health matters. Discover experienced doctors and healthcare specialists
        based on your needs, location, and preferences — all in one simple and
        user-friendly platform.
      </p>

      <div id="inp">
        <form id="drop" onSubmit={handleSearch}>
          <select
            id="select"
            aria-label="Department"
            value={department}
            onChange={(e) => {
              setDepartment(e.target.value);
              if (searchResult) setSearchResult(null);
            }}
          >
            <option value="">Department</option>
            <option value="ortho">Orthopedics</option>
            <option value="cardio">Cardiology</option>
            <option value="neuro">Neurology</option>
          </select>

          <input
            type="text"
            placeholder="Keyword"
            aria-label="Search keyword"
            value={keyword}
            onChange={(e) => {
              setKeyword(e.target.value);
              if (searchResult) setSearchResult(null);
            }}
          />

          <button type="submit">Search</button>
        </form>

        {searchResult && (
          <p className="search-feedback" role="status">
            {searchResult.text}
          </p>
        )}
      </div>
    </div>
  );
}

export default memo(Healthcare);
