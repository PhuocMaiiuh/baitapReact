import React, { useState } from 'react';
import BaiTap1 from './baitap/BaiTap1';
import BaiTap2 from './baitap/BaiTap2';
import BaiTap3 from './baitap/BaiTap3';
import BaiTap4 from './baitap/BaiTap4'; 
import BaiTap5 from './baitap/BaiTap5';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState(1);

  return (
    <div id="root">
      <h1>Danh sách bài tập React</h1>

      <div className="tab-navigation">
        <button className={activeTab === 1 ? "tab-btn active" : "tab-btn"} onClick={() => setActiveTab(1)}>Bài 1</button>
        <button className={activeTab === 2 ? "tab-btn active" : "tab-btn"} onClick={() => setActiveTab(2)}>Bài 2</button>
        <button className={activeTab === 3 ? "tab-btn active" : "tab-btn"} onClick={() => setActiveTab(3)}>Bài 3</button>
        <button className={activeTab === 4 ? "tab-btn active" : "tab-btn"} onClick={() => setActiveTab(4)}>Bài 4</button>
        <button className={activeTab === 5 ? "tab-btn active" : "tab-btn"} onClick={() => setActiveTab(5)}>Bài 5</button>
      </div>

      <div className="app-container">
        {activeTab === 1 && <BaiTap1 />}
        {activeTab === 2 && <BaiTap2 />}
        {activeTab === 3 && <BaiTap3 />}
        {activeTab === 4 && <BaiTap4 />}
        {activeTab === 5 && <BaiTap5 />}
      </div>
    </div>
  );
}

export default App;