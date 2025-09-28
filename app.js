// ゲーム状態管理
const gameState = {
    currentArea: null,
    currentQuestion: 0,
    score: 0,
    treasures: 0,
    level: 1,
    completedAreas: [],
    totalQuestions: 0,
    totalCorrect: 0
};

// ローカルストレージからの状態復元
function loadGameState() {
    const saved = localStorage.getItem('chemicalBondingLegend');
    if (saved) {
        Object.assign(gameState, JSON.parse(saved));
        updateUI();
    }
}

// ローカルストレージへの状態保存
function saveGameState() {
    localStorage.setItem('chemicalBondingLegend', JSON.stringify(gameState));
}

// エリアデータ定義
const AREAS = {
    ionic: {
        title: '第1の試練：イオンの城塞',
        character: '👑🛡️',
        characterName: 'イオン王',
        intro: '勇者よ、ここでは陽イオンと陰イオンが静電気的な力で強く結ばれておる。我が試練に答え、イオン結合の秘宝を得よ！',
        reward: '⚡ イオン結合の秘宝',
        badge: 'イオン使い',
        questions: [
            {
                title: "問題1「イオン結合の基本」",
                question: "陽イオンと陰イオンの間に働く力は？",
                options: [
                    "A) 共有結合",
                    "B) 静電気的引力(クーロン力)",
                    "C) 分子間力",
                    "D) 金属結合"
                ],
                correct: 1,
                explanation: "クーロン力による静電気的引力がイオン結合の本質です"
            },
            {
                title: "問題2「電気伝導性」",
                question: "塩化ナトリウム(NaCl)の固体が電気を通さない理由は？",
                options: [
                    "A) イオンが動けないから",
                    "B) 結合が弱いから",
                    "C) 温度が低いから",
                    "D) 水分がないから"
                ],
                correct: 0,
                explanation: "固体ではイオンが固定されています。融解や水溶液では自由に動けます"
            },
            {
                title: "問題3「組成式の決定」",
                question: "カルシウムイオン(Ca²⁺)と塩化物イオン(Cl⁻)からできる化合物は？",
                options: [
                    "A) CaCl",
                    "B) CaCl₂",
                    "C) Ca₂Cl",
                    "D) CaCl₃"
                ],
                correct: 1,
                explanation: "電荷の総和が0になるよう、Ca²⁺：Cl⁻ = 1：2の比率"
            },
            {
                title: "問題4「イオン結晶の性質」",
                question: "イオン結晶の特徴として正しいものは？",
                options: [
                    "A) 展性・延性に富む",
                    "B) 硬いがもろい",
                    "C) 融点が低い",
                    "D) 電気をよく通す"
                ],
                correct: 1,
                explanation: "力が加わると同種イオンが反発し、もろく割れます"
            },
            {
                title: "問題5「イオンの例」",
                question: "イオンからなる物質はどれですか？",
                options: [
                    "A) 水(H₂O)",
                    "B) 塩化ナトリウム(NaCl)",
                    "C) 二酸化炭素(CO₂)",
                    "D) メタン(CH₄)"
                ],
                correct: 1,
                explanation: "塩化ナトリウムは陽イオン(Na⁺)と陰イオン(Cl⁻)からなるイオン化合物です"
            }
        ]
    },
    molecular: {
        title: '第2の試練：分子の森林',
        character: '🧙‍♂️🌿',
        characterName: '賢者モレキュール',
        intro: 'ここは共有結合の森じゃ。原子が電子を共有して分子をつくり、電子対が互いに反発して最も離れる配置をとることで、様々な形の分子が生まれるのじゃ！',
        reward: '🌿 共有結合の秘宝',
        badge: '分子術師',
        questions: [
            {
                title: "問題1「共有結合の基本」",
                question: "非金属原子同士が電子を共有する結合は？",
                options: [
                    "A) イオン結合",
                    "B) 共有結合",
                    "C) 金属結合",
                    "D) 分子間力"
                ],
                correct: 1,
                explanation: "価電子を出し合って共有し、安定な電子配置になります"
            },
            {
                title: "問題2「水分子の形」",
                question: "水(H₂O)の形は？",
                options: [
                    "A) 直線形",
                    "B) 折れ線形",
                    "C) 三角錐形",
                    "D) 正四面体形"
                ],
                correct: 1,
                explanation: "酸素原子周りの4組の電子対（共有2組・非共有2組）が反発するため"
            },
            {
                title: "問題3「メタンの形」",
                question: "メタン(CH₄)の形は？",
                options: [
                    "A) 直線形",
                    "B) 折れ線形",
                    "C) 三角錐形",
                    "D) 正四面体形"
                ],
                correct: 3,
                explanation: "中心炭素の4組共有電子対が最も離れる配置→正四面体"
            },
            {
                title: "問題4「アンモニウムイオンの形」",
                question: "アンモニウムイオン(NH₄⁺)の形は？",
                options: [
                    "A) 直線形",
                    "B) 折れ線形",
                    "C) 三角錐形",
                    "D) 正四面体形"
                ],
                correct: 3,
                explanation: "中心窒素の4組共有電子対→正四面体"
            },
            {
                title: "問題5「極性分子」",
                question: "極性分子を選べ",
                options: [
                    "A) 二酸化炭素(CO₂)",
                    "B) 水(H₂O)",
                    "C) メタン(CH₄)",
                    "D) 四塩化炭素(CCl₄)"
                ],
                correct: 1,
                explanation: "H₂Oは折れ線形で極性が打ち消されない"
            }
        ]
    },
    metallic: {
        title: '第3の試練：金属の鉱山',
        character: '⛏️👷‍♂️',
        characterName: '親方メタリック',
        intro: 'おお勇者よ！この鉱山では自由電子が金属原子たちを結びつけておる。その不思議な力の秘密を解き明かせ！',
        reward: '💎 金属結合の秘宝',
        badge: '金属王',
        questions: [
            {
                title: "問題1「金属結合の基本」",
                question: "金属が電気を通す主因は？",
                options: [
                    "A) イオンの移動",
                    "B) 自由電子の移動",
                    "C) 分子の移動",
                    "D) 原子の移動"
                ],
                correct: 1,
                explanation: "自由電子が結晶中を移動することで電気を伝えます"
            },
            {
                title: "問題2「金属光沢」",
                question: "金属光沢の理由は？",
                options: [
                    "A) 表面が滑らか",
                    "B) 自由電子が光を反射",
                    "C) 密度が大きい",
                    "D) 結晶構造が規則的"
                ],
                correct: 1,
                explanation: "自由電子が光に応答し反射します"
            },
            {
                title: "問題3「展性・延性」",
                question: "展性・延性がある理由は？",
                options: [
                    "A) 結合が弱い",
                    "B) 原子層が滑れる",
                    "C) 温度が上がる",
                    "D) 電子が増える"
                ],
                correct: 1,
                explanation: "層が滑っても自由電子が結合を保ちます"
            },
            {
                title: "問題4「電気伝導性」",
                question: "最も電気伝導性が高い金属は？",
                options: [
                    "A) 金(Au)",
                    "B) 銅(Cu)",
                    "C) 銀(Ag)",
                    "D) アルミニウム(Al)"
                ],
                correct: 2,
                explanation: "銀＞銅＞金の順です"
            },
            {
                title: "問題5「合金」",
                question: "合金とは？",
                options: [
                    "A) 金属の酸化物",
                    "B) 2種類以上の金属材料",
                    "C) 加熱した金属",
                    "D) 冷却した金属"
                ],
                correct: 1,
                explanation: "性質向上のために混ぜる材料です"
            }
        ]
    },
    crystal: {
        title: '最終試練：結晶の神殿',
        character: '🐉💎',
        characterName: '物質分類ドラゴン',
        intro: 'ついに最後の試練だ！すべての結合と物質分類、分子の形の知識を統合し、物質分類ドラゴンを倒すのだ！',
        reward: '👑 化学結合マスター',
        badge: '結晶マスター',
        questions: [
            {
                title: "問題1「物質分類」",
                question: '「二酸化ケイ素(SiO₂)」の正しい分類は？',
                options: [
                    "A) 金属",
                    "B) イオンからなる物質",
                    "C) 分子からなる物質",
                    "D) 共有結合結晶"
                ],
                correct: 3,
                explanation: "SiとOが三次元に共有結合した結晶です"
            },
            {
                title: "問題2「電気伝導性」",
                question: "固体で電気を通さず、水溶液で通すのは？",
                options: [
                    "A) 金属",
                    "B) イオンからなる物質",
                    "C) 分子からなる物質",
                    "D) 共有結合結晶"
                ],
                correct: 1,
                explanation: "イオンが溶液中で移動可能になります"
            },
            {
                title: "問題3「融点比較」",
                question: "一般に最も融点が高いのは？",
                options: [
                    "A) 分子結晶",
                    "B) イオン結晶",
                    "C) 金属結晶",
                    "D) 共有結合結晶"
                ],
                correct: 3,
                explanation: "共有結合結晶は非常に強固です"
            },
            {
                title: "問題4「分子の形」",
                question: "CO₂が直線形になる理由に近いのは？",
                options: [
                    "A) Oが2個あるから",
                    "B) 中心原子周りの2組電子対が反発",
                    "C) 二重結合が強いから",
                    "D) 無極性だから"
                ],
                correct: 1,
                explanation: "二重結合も1組として数え、2組が最大に離れる配置"
            },
            {
                title: "問題5「化学式」",
                question: '化学式の使い分け：「NaCl」は？',
                options: [
                    "A) 分子式",
                    "B) 組成式",
                    "C) 構造式",
                    "D) 電子式"
                ],
                correct: 1,
                explanation: "特定の分子がなく、最簡比の組成式で表します"
            }
        ]
    }
};

let selectedAnswer = null;

// 画面制御
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
    
    if (screenId === 'worldMap') {
        updateUI();
    }
}

// UI更新
function updateUI() {
    document.getElementById('playerLevel').textContent = gameState.level;
    document.getElementById('treasureCount').textContent = gameState.treasures;
    
    // エリアカードの状態更新
    gameState.completedAreas.forEach(areaId => {
        const areaCard = document.querySelector(`[data-area="${areaId}"]`);
        if (areaCard) {
            areaCard.classList.add('completed');
        }
    });
    
    // 結晶の神殿のロック解除
    const crystalCard = document.querySelector('[data-area="crystal"]');
    if (crystalCard) {
        if (gameState.treasures >= 3) {
            crystalCard.classList.remove('locked');
        } else {
            crystalCard.classList.add('locked');
        }
    }
}

// エリア入場
function enterArea(areaId) {
    if (areaId === 'crystal' && gameState.treasures < 3) {
        alert('まだ封印は解けない… 秘宝を3つ集めてから来るのだ！');
        return;
    }
    
    if (!AREAS[areaId]) {
        alert(`${areaId}エリアは準備中です！`);
        return;
    }
    
    gameState.currentArea = areaId;
    const area = AREAS[areaId];
    
    // クエスト画面の設定
    document.getElementById('questTitle').textContent = area.title;
    document.getElementById('questCharacter').textContent = area.character;
    document.getElementById('characterName').textContent = area.characterName;
    document.getElementById('introMessage').textContent = area.intro;
    document.getElementById('totalQ').textContent = area.questions.length;
    
    // セクションの初期化
    document.getElementById('questIntro').classList.remove('hidden');
    document.getElementById('questQuiz').classList.add('hidden');
    document.getElementById('questReward').classList.add('hidden');
    
    showScreen('questScreen');
}

// クエスト開始
function startQuest() {
    gameState.currentQuestion = 0;
    gameState.score = 0;
    selectedAnswer = null;
    
    document.getElementById('questIntro').classList.add('hidden');
    document.getElementById('questQuiz').classList.remove('hidden');
    document.getElementById('questReward').classList.add('hidden');
    
    showQuestion();
}

// 問題表示
function showQuestion() {
    const area = AREAS[gameState.currentArea];
    const question = area.questions[gameState.currentQuestion];
    
    // 進捗更新
    document.getElementById('currentQ').textContent = gameState.currentQuestion + 1;
    document.getElementById('progressFill').style.width = 
        ((gameState.currentQuestion + 1) / area.questions.length * 100) + '%';
    
    // 問題内容設定
    document.getElementById('questionTitle').textContent = question.title;
    document.getElementById('questionText').textContent = question.question;
    
    // 選択肢生成
    const optionsContainer = document.getElementById('questionOptions');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'answer-option';
        optionDiv.textContent = option;
        optionDiv.onclick = () => selectAnswer(index);
        optionsContainer.appendChild(optionDiv);
    });
    
    // ボタン状態リセット
    document.getElementById('submitBtn').disabled = true;
    document.getElementById('feedback').classList.add('hidden');
    selectedAnswer = null;
}

// 答え選択
function selectAnswer(index) {
    selectedAnswer = index;
    
    const options = document.querySelectorAll('.answer-option');
    options.forEach((option, i) => {
        option.classList.toggle('selected', i === index);
    });
    
    document.getElementById('submitBtn').disabled = false;
}

// 回答送信
function submitAnswer() {
    if (selectedAnswer === null) return;
    
    const area = AREAS[gameState.currentArea];
    const question = area.questions[gameState.currentQuestion];
    const isCorrect = selectedAnswer === question.correct;
    
    if (isCorrect) {
        gameState.score++;
        gameState.totalCorrect++;
    }
    gameState.totalQuestions++;
    
    // 答えの視覚的表示
    const options = document.querySelectorAll('.answer-option');
    options.forEach((option, i) => {
        if (i === question.correct) {
            option.classList.add('correct');
        } else if (i === selectedAnswer && !isCorrect) {
            option.classList.add('incorrect');
        }
        option.onclick = null; // クリック無効化
    });
    
    // フィードバック表示
    showFeedback(isCorrect, question.explanation);
}

// フィードバック表示
function showFeedback(isCorrect, explanation) {
    const feedbackDiv = document.getElementById('feedback');
    const contentDiv = document.getElementById('feedbackContent');
    
    contentDiv.innerHTML = `
        <div class="feedback-title" style="color: ${isCorrect ? 'var(--success-color)' : 'var(--error-color)'}">
            ${isCorrect ? '🎉 正解！' : '❌ 不正解'}
        </div>
        <div class="feedback-explanation">${explanation}</div>
    `;
    
    feedbackDiv.classList.remove('hidden');
    document.getElementById('submitBtn').disabled = true;
}

// 次の問題
function nextQuestion() {
    gameState.currentQuestion++;
    
    if (gameState.currentQuestion < AREAS[gameState.currentArea].questions.length) {
        showQuestion();
    } else {
        showReward();
    }
}

// 報酬表示
function showReward() {
    const area = AREAS[gameState.currentArea];
    
    document.getElementById('questQuiz').classList.add('hidden');
    document.getElementById('questReward').classList.remove('hidden');
    
    // 報酬内容設定
    const rewardItems = document.getElementById('rewardItems');
    rewardItems.innerHTML = `
        <div class="reward-item">${area.reward} 獲得！</div>
        <div class="reward-item">🎖️ 称号「${area.badge}」獲得！</div>
        <div class="reward-item">正解率：${Math.round(gameState.score / area.questions.length * 100)}%</div>
    `;
}

// クエスト完了
function completeQuest() {
    const areaId = gameState.currentArea;
    
    if (!gameState.completedAreas.includes(areaId)) {
        gameState.completedAreas.push(areaId);
        gameState.treasures++;
        gameState.level = Math.min(5, gameState.level + 1);
    }
    
    saveGameState();
    
    // 全エリア完了チェック
    if (gameState.treasures >= 4) {
        showFinalResult();
    } else {
        showScreen('worldMap');
    }
}

// 最終結果表示
function showFinalResult() {
    const accuracy = gameState.totalQuestions > 0 ? 
        Math.round(gameState.totalCorrect / gameState.totalQuestions * 100) : 0;
    
    document.getElementById('finalLevel').textContent = gameState.level;
    document.getElementById('totalAccuracy').textContent = accuracy + '%';
    
    // バッジの表示更新
    gameState.completedAreas.forEach(areaId => {
        const badge = document.querySelector(`[data-area="${areaId}"].badge`);
        if (badge) {
            badge.classList.add('earned');
        }
    });
    
    showScreen('resultScreen');
}

// 初期化
document.addEventListener('DOMContentLoaded', function() {
    loadGameState();
    showScreen('titleScreen');
});

// PWAインストール促進
let deferredPrompt;

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    
    // インストールボタンを表示（オプション）
    const installButton = document.createElement('button');
    installButton.textContent = 'アプリをインストール';
    installButton.className = 'rpg-button';
    installButton.style.position = 'fixed';
    installButton.style.bottom = '20px';
    installButton.style.right = '20px';
    installButton.style.zIndex = '9999';
    
    installButton.addEventListener('click', async () => {
        if (deferredPrompt) {
            deferredPrompt.prompt();
            const { outcome } = await deferredPrompt.userChoice;
            if (outcome === 'accepted') {
                installButton.remove();
            }
            deferredPrompt = null;
        }
    });
    
    document.body.appendChild(installButton);
});
