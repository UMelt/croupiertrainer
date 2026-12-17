import db from '../db/db.js';




function getLocalUserStats() {
    userStats = JSON.parse(localStorage.getItem('stats')) || {};
    return userStats;
};

function setLocalUserStats(userStats) {
    localStorage.set('stats', JSON.stringify(userStats));
};


export async function recordUserStats(){
    stats = getLocalUserStats();
    await post('/stats/picturebets/record', {stats : stats});
}

export async function retrieveUserStats(){
    const response = await post('/stats/picturebets');
    return response.stats;
}