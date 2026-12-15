class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findDuplicate(nums) {
        // i am thinking this is find-union problem, as its asking for duplicate number 
        // let me try using find union pattern 

        // no im using the wrong algorith,  it should be flyod algorithm for cycle detection

        let slow = 0;
        let fast = 0;
          while (true) {
            slow = nums[slow];
            fast = nums[nums[fast]];
            if (slow === fast) {
                break;
            }
        }
        let slow2 = 0;
        while(slow !== slow2) {
            slow = nums[slow];
            slow2 = nums[slow2]
        }
        return slow;
    }
}
