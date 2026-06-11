
export function commonChild(s1: string, s2: string) {
    // Find the Common Characters matching the index greather than or equal to index of iterationChild
    function implemenation(child1: string, child2: string){
        const child1Arr = child1.split('');
        const child2Arr = child2.split('');
        const arr = new Array(child1Arr.length).fill(false);
        const keeptrack = new Map<string, Set<number>>();
        for(let [chIdx, ch] of child1Arr.entries()) {
            const ch2Idx = child2Arr.lastIndexOf(ch);

            if(ch2Idx !== -1){
                const set1 = keeptrack.get(ch) ?? new Set();
                if(!set1.has(ch2Idx) && ch2Idx >= chIdx) {
                    arr[chIdx] = ch;
                }
                keeptrack.set(ch,set1.add(ch2Idx));
            }            
        }

        const count = arr.reduce((counter,ch)  => !!ch ?  counter + 1: counter,0);
        const arrFilter = arr.filter(a => !!a);
        return {
            count ,
            commonCharacter: arrFilter
       }
    }
    
    return implemenation(s1,s2).count > implemenation(s2,s1) ?  implemenation(s1,s2): implemenation(s2,s1);    
}