class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let maxArea = -Infinity;
        let left = 0;
        let right = heights.length-1;
        while(left<right) {
            let leftHeight = heights[left];
            let rightHeight = heights[right];
            let area = (right-left) * Math.min(leftHeight, rightHeight);
            maxArea = Math.max(maxArea, area);
            if(leftHeight < rightHeight) {
                left++
            } else {
                right--
            }
         }
         return maxArea
    }
}
