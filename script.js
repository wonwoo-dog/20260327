// 專業技能數據 (9項)
const skillData = [
    { name: "前端開發", p: 90 }, { name: "後端網頁", p: 80 },
    { name: "平面設計", p: 85 }, { name: "插畫", p: 70 },
    { name: "品牌視覺", p: 75 }, { name: "介面設計", p: 88 },
    { name: "AutoCAD", p: 60 }, { name: "3D建模", p: 70 },
    { name: "專案管理", p: 82 }
];

// 程式技能數據
const programData = [
    { name: "Javascript", score: 90 },
    { name: "CSS/HTML", score: 95 },
    { name: "NodeJS", score: 70 }
];

// 渲染圓弧技能
const skillList = document.querySelector('.list-skill');
skillData.forEach(item => {
    skillList.innerHTML += `
        <li>
            <div class="circle" style="--p: ${item.p}">
                <span>${item.p}%</span>
            </div>
            ${item.name}
        </li>
    `;
});

// 渲染長條技能
const progList = document.querySelector('.list-program');
programData.forEach(item => {
    progList.innerHTML += `
        <li>
            <div class="prog-name">${item.name}</div>
            <div class="bar-bg">
                <div class="bar-fill" style="width: ${item.score}%"></div>
            </div>
        </li>
    `;
});