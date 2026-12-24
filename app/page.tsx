import { Search } from "lucide-react";
import React from "react";

function Home() {
  return (
    <div className="mx-5">
      <button type="button" className="currency-btn">
        <span>🎌</span> USD
      </button>
      <div className="space-y-5 flex flex-col">
        <button type="button" className="btn">
          Log Conversion
        </button>

        <button type="button" className="clear-btn">
          Clear all
        </button>
        <button type="button" className="search-input">
          <Search />
          <input placeholder="Search currencies..." className="outline-none" />
        </button>

        <button type="button" className="tab-btn">
          Tab Button <span>4</span>
        </button>
      </div>
    </div>
  );
}

export default Home;
