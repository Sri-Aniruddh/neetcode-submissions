class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    
    longestConsecutive(nums) {
        if (nums.length === 0) return 0;
        let srtArr = nums.sort((a, b) => a - b);
        let longest = 1;
        let streak = 1;
        for (let i = 1; i < srtArr.length; i++) {
            if (srtArr[i] === srtArr[i - 1]) {
                continue;
            }
            if (srtArr[i] === srtArr[i - 1] + 1) {
                streak++;
                longest = Math.max(longest, streak);
            }
            else {
                streak = 1;
            }
        }
        return longest;
    }
}
