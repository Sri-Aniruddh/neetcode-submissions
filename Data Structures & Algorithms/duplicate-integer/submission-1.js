class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const st=nums.sort()
        for(let i=0;i<=st.length-1;i++){
            if(st[i]===st[i+1]){
                return true
            }
        }
        return false
    }
}
