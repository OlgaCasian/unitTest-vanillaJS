const { rockPaperScissors } = require('./functions');

function assert(condition, message) {
    if(!condition) {
        throw new Error(message || 'Assertion failed');
    }
}

function test(description, fn) {
    try {
        fn();
        console.log('✅', description);
    } catch (error) {
        console.error('❌', description);
        console.error('   →', error.message);
    }   
}

function describe(suiteName, fn) {
    console.log('\nSuite:', suiteName);
    fn();
}

describe('rockPaperScissors function', () => {
    test('rockPaperScissors("Rock", "Rock") should return "Tie".', () => {
        const result = rockPaperScissors("Rock", "Rock");
        assert(result === 'Tie', `Expected Tie, got ${result}`);
    });
    test('rockPaperScissors("Rock", "Paper") should return "Player 2 wins".', () => {
        const result = rockPaperScissors("Rock", "Paper");
        assert(result === 'Player 2 wins', `Expected Player 2 wins, got ${result}`);
    });
    test('rockPaperScissors("Scissors", "Paper") should return "Player 1 wins".', () => {
        const result = rockPaperScissors("Scissors", "Paper");
        assert(result === 'Player 1 wins', `Expected Player 1 wins, got ${result}`);
    });
    test('rockPaperScissors("Rock", "Scissors") should return "Player 1 wins".', () => {
        const result = rockPaperScissors("Rock", "Scissors");
        assert(result === 'Player 1 wins', `Expected Player 1 wins, got ${result}`);
    });
    test('rockPaperScissors("Scissors", "Scissors") should return "Tie".', () => {
        const result = rockPaperScissors("Scissors", "Scissors");
        assert(result === 'Tie', `Expected Tie, got ${result}`);
    });
    test('rockPaperScissors("Scissors", "Rock") should return "Player 2 wins".', () => {
        const result = rockPaperScissors("Scissors", "Rock");
        assert(result === 'Player 2 wins', `Expected Player 2 wins, got ${result}`);
    });
});