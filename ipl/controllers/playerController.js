const fs = require('fs').promises;
const path = require('path');

const dataPath = path.join(__dirname, '../data/players.json');

// Helper to read data
async function getPlayersData() {
    try {
        const data = await fs.readFile(dataPath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        if (error.code === 'ENOENT') {
            await savePlayersData([]);
            return [];
        }
        throw error;
    }
}

// Helper to save data
async function savePlayersData(players) {
    await fs.writeFile(dataPath, JSON.stringify(players, null, 2), 'utf8');
}

exports.getAllPlayers = async (req, res, next) => {
    try {
        const players = await getPlayersData();
        res.json(players);
    } catch (error) {
        next(error);
    }
};

exports.getSinglePlayer = async (req, res, next) => {
    try {
        const players = await getPlayersData();
        const player = players.find(p => p.id === parseInt(req.params.id));
        if (!player) {
            return res.status(404).json({ error: 'Player not found.' });
        }
        res.json(player);
    } catch (error) {
        next(error);
    }
};

exports.createPlayer = async (req, res, next) => {
    try {
        const { name, age, totalScore } = req.body;
        
        // Input validation
        if (!name || typeof name !== 'string') {
            return res.status(400).json({ error: 'Valid name is required.' });
        }
        if (age === undefined || typeof age !== 'number' || age <= 0) {
            return res.status(400).json({ error: 'Valid age greater than 0 is required.' });
        }
        if (totalScore === undefined || typeof totalScore !== 'number') {
            return res.status(400).json({ error: 'Valid totalScore is required.' });
        }

        const players = await getPlayersData();
        
        // Auto-generate ID: max existing id + 1, or 1 if empty
        const newId = players.length > 0 ? Math.max(...players.map(p => p.id)) + 1 : 1;
        
        const newPlayer = {
            id: newId,
            name,
            age,
            totalScore
        };
        
        players.push(newPlayer);
        await savePlayersData(players);
        
        res.status(201).json(newPlayer);
    } catch (error) {
        next(error);
    }
};

exports.updatePlayer = async (req, res, next) => {
    try {
        const { name, age, totalScore } = req.body;
        const players = await getPlayersData();
        const playerIndex = players.findIndex(p => p.id === parseInt(req.params.id));
        
        if (playerIndex === -1) {
            return res.status(404).json({ error: 'Player not found.' });
        }

        const player = players[playerIndex];
        
        // Validate and update fields conditionally
        if (name !== undefined) {
             if (typeof name !== 'string' || name.trim() === '') {
                 return res.status(400).json({ error: 'Valid name is required if updating.' });
             }
             player.name = name;
        }
        
        if (age !== undefined) {
            if (typeof age !== 'number' || age <= 0) {
                return res.status(400).json({ error: 'Valid age greater than 0 is required if updating.' });
            }
            player.age = age;
        }
        
        if (totalScore !== undefined) {
            if (typeof totalScore !== 'number') {
                 return res.status(400).json({ error: 'Valid totalScore is required if updating.' });
            }
            player.totalScore = totalScore;
        }

        players[playerIndex] = player;
        await savePlayersData(players);
        
        res.json(player);

    } catch (error) {
        next(error);
    }
};

exports.deletePlayer = async (req, res, next) => {
    try {
        const players = await getPlayersData();
        const playerIndex = players.findIndex(p => p.id === parseInt(req.params.id));
        
        if (playerIndex === -1) {
            return res.status(404).json({ error: 'Player not found.' });
        }
        
        const deletedPlayer = players.splice(playerIndex, 1);
        await savePlayersData(players);
        
        res.json({ message: 'Player deleted successfully', player: deletedPlayer[0] });
    } catch (error) {
        next(error);
    }
};

exports.getScoreboard = async (req, res, next) => {
    try {
        const players = await getPlayersData();
        // Sort players by totalScore descending
        players.sort((a, b) => b.totalScore - a.totalScore);
        res.json(players);
    } catch (error) {
        next(error);
    }
};
