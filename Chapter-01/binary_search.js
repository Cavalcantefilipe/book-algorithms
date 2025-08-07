function binarySearch(arr, target) {
    let low = 0;
    let high = arr.length - 1;
    if (arr.length === 0) {
        return -1;
    }

    while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        if (arr[mid] === target) {
            return mid;
        }
        if (arr[mid] < target) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return -1;
}

const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];

console.log(binarySearch(arr, 5));
console.log(arr[4]);