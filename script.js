// Pokemon data
const pokemonData = {
    1: {
        id: 1,
        name: "Charmander",
        type: ["Fire"],
        hp: 100,
        maxHp: 100,
        attack: 52,
        defense: 43,
        speed: 65,
        moves: [
            { name: "Tackle", type: "Normal", power: 40, pp: 35 },
            { name: "Ember", type: "Fire", power: 40, pp: 25 },
            { name: "Quick Attack", type: "Normal", power: 40, pp: 30 },
            { name: "Scratch", type: "Normal", power: 40, pp: 35 }
        ],
        sprite: "🔥"
    },
    2: {
        id: 2,
        name: "Bulbasaur",
        type: ["Grass"],
        hp: 100,
        maxHp: 100,
        attack: 49,
        defense: 49,
        speed: 45,
        moves: [
            { name: "Tackle", type: "Normal", power: 40, pp: 35 },
            { name: "Vine Whip", type: "Grass", power: 45, pp: 25 },
            { name: "Quick Attack", type: "Normal", power: 40, pp: 30 },
            { name: "Leech Seed", type: "Grass", power: 0, pp: 10 }
        ],
        sprite: "🌿"
    },
    3: {
        id: 3,
        name: "Squirtle",
        type: ["Water"],
        hp: 100,
        maxHp: 100,
        attack: 48,
        defense: 65,
        speed: 43,
        moves: [
            { name: "Tackle", type: "Normal", power: 40, pp: 35 },
            { name: "Water Gun", type: "Water", power: 40, pp: 25 },
            { name: "Quick Attack", type: "Normal", power: 40, pp: 30 },
            { name: "Bubble", type: "Water", power: 40, pp: 30 }
        ],
        sprite: "💧"
    },
    4: {
        id: 4,
        name: "Pikachu",
        type: ["Electric"],
        hp: 100,
        maxHp: 100,
        attack: 55,
        defense: 40,
        speed: 90,
        moves: [
            { name: "Thunder Shock", type: "Electric", power: 40, pp: 30 },
            { name: "Quick Attack", type: "Normal", power: 40, pp: 30 },
            { name: "Thunder Wave", type: "Electric", power: 0, pp: 20 },
            { name: "Electro Ball", type: "Electric", power: 60, pp: 10 }
        ],
        sprite: "⚡"
    },
    5: {
        id: 5,
        name: "Jigglypuff",
        type: ["Normal"],
        hp: 120,
        maxHp: 120,
        attack: 45,
        defense: 20,
        speed: 20,
        moves: [
            { name: "Sing", type: "Normal", power: 0, pp: 15 },
            { name: "Pound", type: "Normal", power: 40, pp: 35 },
            { name: "Quick Attack", type: "Normal", power: 40, pp: 30 },
            { name: "Disable", type: "Normal", power: 0, pp: 20 }
        ],
        sprite: "🎀"
    },
    6: {
        id: 6,
        name: "Gengar",
        type: ["Ghost"],
        hp: 100,
        maxHp: 100,
        attack: 65,
        defense: 60,
        speed: 110,
        moves: [
            { name: "Shadow Ball", type: "Ghost", power: 80, pp: 15 },
            { name: "Lick", type: "Ghost", power: 30, pp: 30 },
            { name: "Night Shade", type: "Ghost", power: 60, pp: 15 },
            { name: "Dream Eater", type: "Psychic", power: 100, pp: 15 }
        ],
        sprite: "👻"
    }
};

// Game state
let gameState = {
    playerTeam: [1, 2, 3],
    opponentTeam: [4, 5, 6],
    playerActive: 0,
    opponentActive: 0,
    playerPokemon: null,
    opponentPokemon: null,
    battleLog: [],
    isPlayerTurn: true,
    gameOver: false
};

// DOM elements
const battleLog = document.querySelector('.log-content');
const moveButtons = document.querySelectorAll('.move-btn');
const switchButtons = document.querySelectorAll('.switch-btn');
const teamMembers = document.querySelectorAll('.team-member');
const turnIndicator = document.querySelector('.turn-indicator');

// Initialize game
function initGame() {
    updateGameDisplay();
    setupEventListeners();
    startNewBattle();
}

// Start a new battle
function startNewBattle() {
    // Reset game state
    gameState.playerActive = 0;
    gameState.opponentActive = 0;
    gameState.isPlayerTurn = true;
    gameState.gameOver = false;
    
    // Set up Pokemon
    gameState.playerPokemon = {...pokemonData[gameState.playerTeam[gameState.playerActive]]};
    gameState.opponentPokemon = {...pokemonData[gameState.opponentTeam[gameState.opponentActive]]};
    
    updateGameDisplay();
    addToBattleLog("A wild " + gameState.opponentPokemon.name + " appeared!");
    addToBattleLog("Go! " + gameState.playerPokemon.name + "!");
}

// Update the game display
function updateGameDisplay() {
    // Update player's active Pokemon
    const playerPokemon = gameState.playerPokemon;
    const playerInfo = document.querySelector('.player-pokemon');
    playerInfo.querySelector('.pokemon-name').textContent = playerPokemon.name;
    playerInfo.querySelector('.pokemon-sprite').textContent = playerPokemon.sprite;
    playerInfo.querySelector('.hp-text').textContent = `HP: ${playerPokemon.hp}/${playerPokemon.maxHp}`;
    const playerHpFill = playerInfo.querySelector('.hp-fill');
    playerHpFill.style.width = `${(playerPokemon.hp / playerPokemon.maxHp) * 100}%`;
    
    // Update opponent's active Pokemon
    const opponentPokemon = gameState.opponentPokemon;
    const opponentInfo = document.querySelector('.opponent-pokemon');
    opponentInfo.querySelector('.pokemon-name').textContent = opponentPokemon.name;
    opponentInfo.querySelector('.pokemon-sprite').textContent = opponentPokemon.sprite;
    opponentInfo.querySelector('.hp-text').textContent = `HP: ${opponentPokemon.hp}/${opponentPokemon.maxHp}`;
    const opponentHpFill = opponentInfo.querySelector('.hp-fill');
    opponentHpFill.style.width = `${(opponentPokemon.hp / opponentPokemon.maxHp) * 100}%`;
    
    // Update turn indicator
    turnIndicator.textContent = gameState.isPlayerTurn ? "Your Turn" : "Opponent's Turn";
    
    // Update team display
    teamMembers.forEach((member, index) => {
        const pokemonId = gameState.playerTeam[index];
        const pokemon = pokemonData[pokemonId];
        member.querySelector('.pokemon-name').textContent = pokemon.name;
        member.querySelector('.hp-text-small').textContent = `HP: ${pokemonData[pokemonId].hp}/${pokemonData[pokemonId].maxHp}`;
        const hpFill = member.querySelector('.hp-fill-small');
        hpFill.style.width = `${(pokemonData[pokemonId].hp / pokemonData[pokemonId].maxHp) * 100}%`;
        
        if (index === gameState.playerActive) {
            member.classList.add('active');
        } else {
            member.classList.remove('active');
        }
    });
    
    // Update button states
    updateButtonStates();
}

// Update button states based on game state
function updateButtonStates() {
    // Enable/disable move buttons
    moveButtons.forEach(btn => {
        btn.disabled = !gameState.isPlayerTurn || gameState.gameOver;
    });
    
    // Enable/disable switch buttons
    switchButtons.forEach(btn => {
        const pokemonIndex = parseInt(btn.dataset.pokemon) - 1;
        btn.disabled = !gameState.isPlayerTurn || gameState.gameOver || 
                      pokemonIndex === gameState.playerActive || 
                      pokemonData[gameState.playerTeam[pokemonIndex]].hp <= 0;
    });
    
    // Update team member buttons
    teamMembers.forEach(member => {
        const pokemonIndex = parseInt(member.dataset.pokemon) - 1;
        member.style.opacity = pokemonData[gameState.playerTeam[pokemonIndex]].hp <= 0 ? '0.5' : '1';
    });
}

// Add message to battle log
function addToBattleLog(message) {
    battleLog.innerHTML += `<div>${message}</div>`;
    battleLog.scrollTop = battleLog.scrollHeight;
}

// Handle player move
function handlePlayerMove(moveName) {
    if (!gameState.isPlayerTurn || gameState.gameOver) return;
    
    const move = gameState.playerPokemon.moves.find(m => m.name === moveName);
    if (!move) return;
    
    // Use move
    const damage = calculateDamage(gameState.playerPokemon, gameState.opponentPokemon, move);
    gameState.opponentPokemon.hp -= damage;
    
    addToBattleLog(`${gameState.playerPokemon.name} used ${move.name}!`);
    addToBattleLog(`It dealt ${damage} damage to ${gameState.opponentPokemon.name}!`);
    
    // Check if opponent fainted
    if (gameState.opponentPokemon.hp <= 0) {
        gameState.opponentPokemon.hp = 0;
        addToBattleLog(`${gameState.opponentPokemon.name} fainted!`);
        checkOpponentFaint();
        return;
    }
    
    // Switch to opponent turn
    gameState.isPlayerTurn = false;
    updateGameDisplay();
    
    // Opponent's turn after delay
    setTimeout(opponentTurn, 1000);
}

// Calculate damage for a move
function calculateDamage(attacker, defender, move) {
    // Simplified damage calculation
    let damage = Math.floor((attacker.attack * move.power) / 50) + 2;
    
    // Type effectiveness (simplified)
    const effectiveness = getTypeEffectiveness(move.type, defender.type);
    damage *= effectiveness;
    
    // Random factor
    damage = Math.floor(damage * (0.85 + Math.random() * 0.3));
    
    return Math.max(1, damage);
}

// Get type effectiveness
function getTypeEffectiveness(attackType, defendType) {
    // Simplified type chart
    const effectivenessChart = {
        "Normal": { "Ghost": 0, "Steel": 0.5, "Fighting": 0.5 },
        "Fire": { "Fire": 0.5, "Water": 0.5, "Grass": 2, "Ice": 2, "Bug": 2, "Steel": 2, "Dragon": 0.5 },
        "Water": { "Fire": 2, "Water": 0.5, "Grass": 0.5, "Ground": 2, "Rock": 2, "Dragon": 0.5 },
        "Electric": { "Water": 2, "Electric": 0.5, "Grass": 0.5, "Ground": 0, "Flying": 2, "Dragon": 0.5 },
        "Grass": { "Fire": 0.5, "Water": 2, "Grass": 0.5, "Poison": 0.5, "Ground": 2, "Flying": 0.5, "Bug": 0.5, "Dragon": 0.5, "Steel": 0.5 },
        "Ice": { "Fire": 0.5, "Water": 0.5, "Grass": 2, "Ice": 0.5, "Ground": 2, "Flying": 2, "Dragon": 2, "Steel": 0.5 },
        "Fighting": { "Normal": 2, "Ice": 2, "Poison": 0.5, "Flying": 0.5, "Psychic": 0.5, "Bug": 0.5, "Rock": 2, "Ghost": 0, "Dark": 2, "Steel": 2 },
        "Poison": { "Grass": 2, "Poison": 0.5, "Ground": 0.5, "Rock": 0.5, "Ghost": 0.5, "Steel": 0, "Fairy": 2 },
        "Ground": { "Fire": 2, "Electric": 2, "Grass": 0.5, "Poison": 2, "Flying": 0, "Bug": 0.5, "Rock": 2, "Steel": 2 },
        "Flying": { "Electric": 0.5, "Grass": 2, "Fighting": 2, "Bug": 2, "Rock": 0.5, "Steel": 0.5 },
        "Psychic": { "Fighting": 2, "Poison": 2, "Psychic": 0.5, "Dark": 0, "Steel": 0.5 },
        "Bug": { "Fire": 0.5, "Grass": 2, "Fighting": 0.5, "Poison": 0.5, "Flying": 0.5, "Ghost": 0.5, "Steel": 0.5, "Dark": 2, "Fairy": 0.5 },
        "Rock": { "Fire": 2, "Ice": 2, "Fighting": 0.5, "Ground": 0.5, "Flying": 2, "Bug": 2, "Steel": 0.5 },
        "Ghost": { "Normal": 0, "Ghost": 2, "Poison": 2, "Bug": 2, "Dark": 0.5 },
        "Dragon": { "Dragon": 2, "Steel": 0.5, "Fairy": 0 },
        "Dark": { "Fighting": 0.5, "Ghost": 2, "Psychic": 2, "Dark": 0.5, "Fairy": 0.5 },
        "Steel": { "Fire": 0.5, "Water": 0.5, "Electric": 0.5, "Ice": 2, "Rock": 2, "Steel": 0.5, "Fairy": 2 },
        "Fairy": { "Fire": 0.5, "Fighting": 2, "Poison": 0.5, "Dragon": 2, "Steel": 0.5 }
    };
    
    let effectiveness = 1;
    for (const type of defendType) {
        if (effectivenessChart[attackType] && effectivenessChart[attackType][type]) {
            effectiveness *= effectivenessChart[attackType][type];
        }
    }
    
    return effectiveness;
}

// Handle opponent turn
function opponentTurn() {
    if (gameState.gameOver) return;
    
    // Simple AI: choose a random move
    const validMoves = gameState.opponentPokemon.moves.filter(move => move.pp > 0);
    if (validMoves.length === 0) {
        // Fallback to tackle if no moves left
        const fallbackMove = { name: "Tackle", type: "Normal", power: 40, pp: 35 };
        opponentAttack(fallbackMove);
    } else {
        const randomMove = validMoves[Math.floor(Math.random() * validMoves.length)];
        opponentAttack(randomMove);
    }
}

// Opponent attacks
function opponentAttack(move) {
    const damage = calculateDamage(gameState.opponentPokemon, gameState.playerPokemon, move);
    gameState.playerPokemon.hp -= damage;
    
    addToBattleLog(`${gameState.opponentPokemon.name} used ${move.name}!`);
    addToBattleLog(`It dealt ${damage} damage to ${gameState.playerPokemon.name}!`);
    
    // Check if player fainted
    if (gameState.playerPokemon.hp <= 0) {
        gameState.playerPokemon.hp = 0;
        addToBattleLog(`${gameState.playerPokemon.name} fainted!`);
        checkPlayerFaint();
        return;
    }
    
    // Switch back to player turn
    gameState.isPlayerTurn = true;
    updateGameDisplay();
}

// Check if opponent Pokemon fainted
function checkOpponentFaint() {
    if (gameState.opponentPokemon.hp <= 0) {
        // Find next alive Pokemon in opponent's team
        let nextAlive = -1;
        for (let i = 0; i < gameState.opponentTeam.length; i++) {
            if (pokemonData[gameState.opponentTeam[i]].hp > 0) {
                nextAlive = i;
                break;
            }
        }
        
        if (nextAlive !== -1) {
            // Switch to next Pokemon
            gameState.opponentActive = nextAlive;
            gameState.opponentPokemon = {...pokemonData[gameState.opponentTeam[gameState.opponentActive]]};
            addToBattleLog(`Go! ${gameState.opponentPokemon.name}!`);
        } else {
            // Player wins
            addToBattleLog("You won the battle!");
            gameState.gameOver = true;
            updateButtonStates();
        }
    }
}

// Check if player Pokemon fainted
function checkPlayerFaint() {
    if (gameState.playerPokemon.hp <= 0) {
        // Find next alive Pokemon in player's team
        let nextAlive = -1;
        for (let i = 0; i < gameState.playerTeam.length; i++) {
            if (pokemonData[gameState.playerTeam[i]].hp > 0) {
                nextAlive = i;
                break;
            }
        }
        
        if (nextAlive !== -1) {
            // Switch to next Pokemon
            gameState.playerActive = nextAlive;
            gameState.playerPokemon = {...pokemonData[gameState.playerTeam[gameState.playerActive]]};
            addToBattleLog(`Go! ${gameState.playerPokemon.name}!`);
        } else {
            // Opponent wins
            addToBattleLog("You lost the battle!");
            gameState.gameOver = true;
            updateButtonStates();
        }
    }
}

// Handle switching Pokemon
function switchPokemon(pokemonIndex) {
    if (!gameState.isPlayerTurn || gameState.gameOver || pokemonIndex === gameState.playerActive) return;
    
    // Check if selected Pokemon is alive
    if (pokemonData[gameState.playerTeam[pokemonIndex]].hp <= 0) return;
    
    gameState.playerActive = pokemonIndex;
    gameState.playerPokemon = {...pokemonData[gameState.playerTeam[gameState.playerActive]]};
    
    addToBattleLog(`Go! ${gameState.playerPokemon.name}!`);
    
    // Switch to opponent turn
    gameState.isPlayerTurn = false;
    updateGameDisplay();
    
    // Opponent's turn after delay
    setTimeout(opponentTurn, 1000);
}

// Setup event listeners
function setupEventListeners() {
    moveButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            handlePlayerMove(btn.dataset.move);
        });
    });
    
    switchButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            switchPokemon(parseInt(btn.dataset.pokemon) - 1);
        });
    });
    
    teamMembers.forEach(member => {
        member.addEventListener('click', () => {
            const pokemonIndex = parseInt(member.dataset.pokemon) - 1;
            switchPokemon(pokemonIndex);
        });
    });
}

// Initialize the game when page loads
document.addEventListener('DOMContentLoaded', initGame);