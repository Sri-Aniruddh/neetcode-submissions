class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        const cleanStr = s.toLowerCase().replace(/[^a-z0-9]/g, "");

        const revStr=cleanStr.split("").reverse().join("")
        if(cleanStr === revStr){
            return true
        }
        else{
            return false
        }
    }
}
