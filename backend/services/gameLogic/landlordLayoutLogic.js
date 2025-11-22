// landlordLayoutLogic.js
// Match-3 like scoring evaluation based on swaps performed.
// Input: {gridBefore, swaps: [{r1,c1,r2,c2,...}], baseReward}
// Output: { success, finalGrid, matchesCleared, score, reward, details }
// Note: For backend pure logic, we accept swap list and run simple detection.

function cloneGrid(g) { return g.map(r => r.slice()); }

function findMatches(grid) {
  const R = grid.length, C = grid[0].length;
  const matched = Array.from({length:R}, ()=>Array(C).fill(false));
  let total = 0;
  // rows
  for (let r=0;r<R;r++){
    for (let c=0;c<C-2;c++){
      const a=grid[r][c], b=grid[r][c+1], cc=grid[r][c+2];
      if (a && a===b && a===cc) {
        let k=0; while(c+k<C && grid[r][c+k]===a){ matched[r][c+k]=true; k++; }
      }
    }
  }
  // cols
  for (let c=0;c<C;c++){
    for (let r=0;r<R-2;r++){
      const a=grid[r][c], b=grid[r+1][c], cc=grid[r+2][c];
      if (a && a===b && a===cc) {
        let k=0; while(r+k<R && grid[r+k][c]===a){ matched[r+k][c]=true; k++; }
      }
    }
  }
  for (let r=0;r<R;r++) for (let c=0;c<C;c++) if (matched[r][c]) total++;
  return { matched, total };
}

function collapseGrid(grid) {
  const R = grid.length, C = grid[0].length;
  for (let c=0;c<C;c++) {
    let write = R-1;
    for (let r=R-1;r>=0;r--) {
      if (grid[r][c]) {
        grid[write][c] = grid[r][c];
        write--;
      }
    }
    for (let r=write;r>=0;r--) grid[r][c] = null;
  }
}

function fillRandom(grid, types = ["A","B","C","D"]) {
  for (let r=0;r<grid.length;r++) for (let c=0;c<grid[0].length;c++) if (!grid[r][c]) grid[r][c] = types[Math.floor(Math.random()*types.length)];
}

function evaluate({ gridBefore, swaps = [], baseReward = 18000 }) {
  let grid = cloneGrid(gridBefore);
  let totalCleared = 0;
  const details = [];
  for (let s=0;s<swaps.length;s++) {
    const sw = swaps[s];
    // perform swap
    const {r1,c1,r2,c2} = sw;
    const tmp = grid[r1][c1]; grid[r1][c1]=grid[r2][c2]; grid[r2][c2]=tmp;
    // detect matches
    let loopCount = 0;
    let roundCleared = 0;
    while (true) {
      const { matched, total } = findMatches(grid);
      if (total === 0) break;
      roundCleared += total;
      totalCleared += total;
      // clear them
      for (let r=0;r<grid.length;r++) for (let c=0;c<grid[0].length;c++) if (matched[r][c]) grid[r][c] = null;
      collapseGrid(grid);
      fillRandom(grid);
      if (++loopCount > 6) break;
    }
    details.push({ swapIndex: s, cleared: roundCleared });
  }
  const score = totalCleared * 10;
  const reward = Math.round(baseReward * (0.2 + Math.min(1, totalCleared / 30)));
  return { success:true, game:"LandlordLayout", matchesCleared: totalCleared, score, reward, finalGrid: grid, details };
}

function play(params={}) { return evaluate(params); }

module.exports = { play, evaluate };

