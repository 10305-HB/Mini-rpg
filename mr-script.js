let player = {
    hp: 100,
    maxHp: 100,
    level: 1,
    exp: 0
};

let monsters = [
    {name: "슬라임", hp: 30, maxHp: 30, exp: 10},
    {name: "고블린", hp: 50, maxHp: 50, exp: 20},
    {name: "드래곤", hp: 100, maxHp: 100, exp: 50}
];

let currentMonster = {...monsters[0]};

const statusEl = document.getElementById('status');
const expEl = document.getElementById('exp');
const attackBtn = document.getElementById('attackBtn');
const healBtn = document.getElementById('healBtn');

function updateStatus() {
    statusEl.textContent = `플레이어 HP: ${player.hp}/${player.maxHp} | 몬스터: ${currentMonster.name} HP: ${currentMonster.hp}/${currentMonster.maxHp}`;
    expEl.textContent = `경험치: ${player.exp} | 레벨: ${player.level}`;
}

function levelUp() {
    while (player.exp >= player.level * 50) {
        player.exp -= player.level * 50;
        player.level += 1;
        player.maxHp += 20;
        player.hp = player.maxHp;
        alert(`레벨업! 레벨 ${player.level} 달성`);
    }
}

function spawnMonster() {
    const idx = Math.floor(Math.random() * monsters.length);
    currentMonster = {...monsters[idx]};
    alert(`새 몬스터 등장: ${currentMonster.name}`);
}

function checkGameOver() {
    if (player.hp <= 0) {
        alert("게임 오버! 몬스터에게 졌습니다.");
        player.hp = player.maxHp;
        player.exp = 0;
        player.level = 1;
        spawnMonster();
    } else if (currentMonster.hp <= 0) {
        alert(`${currentMonster.name} 처치! 경험치 ${currentMonster.exp} 획득`);
        player.exp += currentMonster.exp;
        levelUp();
        spawnMonster();
    }
}

attackBtn.addEventListener('click', () => {
    const playerAttack = Math.floor(Math.random() * 20) + 5;
    const monsterAttack = Math.floor(Math.random() * 15) + 5;
    currentMonster.hp -= playerAttack;
    player.hp -= monsterAttack;
    updateStatus();
    checkGameOver();
});

healBtn.addEventListener('click', () => {
    const heal = Math.floor(Math.random() * 15) + 5;
    player.hp += heal;
    if (player.hp > player.maxHp) player.hp = player.maxHp;
    const monsterAttack = Math.floor(Math.random() * 15) + 5;
    player.hp -= monsterAttack;
    updateStatus();
    checkGameOver();
});

updateStatus();
