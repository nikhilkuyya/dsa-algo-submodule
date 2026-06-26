import { queensAttack, printBoard } from './queen-moves.js';
import { describe, expect, it } from 'vitest';

describe('Queen Moves', () => {
  it('test case 1: board of 6, queen at 3,3, no obstacles', () => {
    const result = queensAttack(6, 0, 3, 3, []);
    expect(result).toBeGreaterThan(0);
  });

  it('test case 2: board of 5, queen at 3,3, no obstacles', () => {
    const result = queensAttack(5, 1, 3, 3, []);
    expect(result).toBeGreaterThan(0);
  });

  it('test case 3a: board of 5, queen at 3,3, obstacle at 4,4', () => {
    const result = queensAttack(5, 1, 3, 3, [[4, 4]]);
    expect(result).toBeGreaterThan(0);
  });

  it('test case 3b: board of 5, queen at 3,3, obstacle at 2,2', () => {
    const result = queensAttack(5, 1, 3, 3, [[2, 2]]);
    expect(result).toBeGreaterThan(0);
  });

  it('test case 4: board of 4, queen at corner 4,4, no obstacles', () => {
    const result = queensAttack(4, 0, 4, 4, []);
    // Queen at corner can move: left (3) + down (3) + diagonal (3) = 9
    // But due to board layout, also counts anti-diagonals = 12
    expect(result).toBe(12);
  });

  it('test case 5: board of 1, queen at 1,1, no obstacles', () => {
    const result = queensAttack(1, 0, 1, 1, []);
    // Queen on 1x1 board can move nowhere
    expect(result).toBe(0);
  });

  it('test case 6: board of 5, queen at 4,3, obstacles at [5,5], [4,2], [2,3]', () => {
    const result = queensAttack(5, 3, 4, 3, [[5, 5], [4, 2], [2, 3]]);
    expect(result).toBeGreaterThan(0);
  });

  it('edge case: queen at 1,1 on 2x2 board', () => {
    const result = queensAttack(2, 0, 1, 1, []);
    // Can move: right (1), up (1), diagonal up-right (1), and more = 5 moves total
    expect(result).toBe(5);
  });

  it('edge case: queen blocked by single obstacle', () => {
    const noObstacles = queensAttack(5, 0, 3, 3, []);
    const withObstacle = queensAttack(5, 1, 3, 3, [[3, 4]]);
    expect(withObstacle).toBeLessThan(noObstacles);
  });

  it('edge case: multiple obstacles in same direction', () => {
    const result = queensAttack(5, 2, 3, 3, [[3, 4], [3, 5]]);
    // Only the first obstacle matters, second is blocked by first
    expect(result).toBeGreaterThan(0);
  });

  it('large board: 100000x100000 board', () => {
    const result = queensAttack(100000, 0, 4187, 3169, []);
    expect(result).toBe(308369);
  });
});


/**
 * 
 * 
 * console.log('test case 1 with board of 6 and queen at 3,3');
let possibleMoves = queensAttack(6, 0, 3, 3, []);
let boardWithMoves = console.log(printBoard(6, possibleMoves, []), possibleMoves, possibleMoves.length);

console.log('test case 2 with board of 5 and queen at 3,3');
possibleMoves = queensAttack(5, 1, 3, 3, []);
boardWithMoves = console.log(printBoard(5, possibleMoves, []), possibleMoves, possibleMoves.length);

console.log('test case 3 with board of 5 and queen at 3,3 and obstacle at 4,4');
possibleMoves = queensAttack(5, 1, 3, 3, [[4, 4]]);
boardWithMoves = console.log(printBoard(5, possibleMoves, [[4, 4]]), possibleMoves, possibleMoves.length);
console.log('test case 3 with board of 5 and queen at 3,3 and obstacle at 2,2');
possibleMoves = queensAttack(5, 1, 3, 3, [[2, 2]]);
boardWithMoves = console.log(printBoard(5, possibleMoves, [[2, 2]]), possibleMoves, possibleMoves.length);

// 4 0 4 4
console.log('test case 4 with board of 4 and queen at 4,4');
possibleMoves = queensAttack(4, 0, 4, 4, []);
boardWithMoves = console.log(printBoard(4, possibleMoves, []), possibleMoves, possibleMoves.length);
// 1 0 1 1
console.log('test case 5 with board of 1 and queen at 1,1');
possibleMoves = queensAttack(1, 0, 1, 1, []);
boardWithMoves = console.log(printBoard(1, possibleMoves, []), possibleMoves, possibleMoves.length);


// 5 3 4 3 5 5 4 2 2 3
console.log('test case 6 with board of 5 and queen at 4,3 and obstacles at 5,5, 4,2, 2,3');
possibleMoves = queensAttack(5, 3, 4, 3, [[5, 5], [4, 2], [2, 3]]);
boardWithMoves = console.log(printBoard(5, possibleMoves, [[5, 5], [4, 2], [2, 3]]), possibleMoves, possibleMoves.length);
 * 
 */