export function highestValuePalindrome(s, n, k) {
    if (k === 0) {
        return isPalindrome(s) ? s : -1;
    }
    const mid = Math.floor(n/2);
    const sArr = s.split('');
    const updatedIdx = new Array(n).fill(false);
    for (let it = 0; it < mid && k > 0; it += 1) {
        const palindromIdx = n - 1 - it;
        const itCh =  sArr[it];
        const palindromVal = sArr[palindromIdx];
        if (!(itCh === palindromVal)) {
            const maxValue = Math.max(itCh, palindromVal);
            sArr[it] = sArr[palindromIdx] = maxValue;
            updatedIdx[it] = updatedIdx[palindromIdx] = true;
            k = k - 1;
        }        
    }

    for (let it = 0; it <= mid && k > 0; it += 1) {
        const palindromIdx = n - 1 - it;
        const itCh =  sArr[it];
        const palindromVal = sArr[palindromIdx];
        const isUpdated = (updatedIdx[itCh] || updatedIdx[palindromIdx]);
        if (isUpdated && k > 0 && itCh !== '9') {
            sArr[it] = sArr[palindromIdx] = '9';
            k =  k - 1;
        } else if(!isUpdated && it === palindromIdx && k >= 1 && itCh !== '9') {
            sArr[it] = sArr[palindromIdx] = '9';
            k = k - 1;
        }else if (!isUpdated && k >= 2 && itCh !== '9') {
            sArr[it] = sArr[palindromIdx] = '9'
            k = k - 2;
        }
    }

    return isPalindrome(sArr.join('')) ? sArr.join('') : -1;
}

function isPalindrome(s: string) {
    return s.split('').reverse().join('') === s;
}