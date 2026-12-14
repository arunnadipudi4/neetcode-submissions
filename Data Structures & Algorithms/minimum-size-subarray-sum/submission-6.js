class Solution {
    /**
     * @param {number} target
     * @param {number[]} nums
     * @return {number}
     */
    minSubArrayLen(target, nums) {
        // i am thinking prefix sum or sliding window
        // but prefix sum might not work, because it says whether there exists a target, 
        // but not if its the mimm length requirement that we need. 

        let left=0;
        let right=0;
        let minLength=Infinity;
        let sum=0;
        while(right<nums.length) {
            sum+=nums[right];
            while(sum>=target) {
                minLength=Math.min(right-left+1, minLength);
                sum-=nums[left];
                left++;
            }
            right++;
        }
        return minLength === Infinity ? 0 : minLength
    }
}
