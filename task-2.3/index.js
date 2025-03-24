// 1. Bubble Sort
function bubbleSort(arr) {
  let iterations = 0;
  let startTime = performance.now();

  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - 1 - i; j++) {
      iterations++;
      if (arr[j] > arr[j + 1]) {
        const tmp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = tmp;
      }
    }
  }

  let endTime = performance.now();
  return {
    sortedArray: arr,
    iterations,
    time: (endTime - startTime).toFixed(3),
  };
}

// 2. Selection Sort
function selectionSort(arr) {
  let iterations = 0;
  let startTime = performance.now();

  for (let i = 0; i < arr.length; i++) {
    let minIndex = i;
    for (let j = i + 1; j < arr.length; j++) {
      iterations++;
      if (arr[j] < arr[minIndex]) {
        minIndex = j;
      }
    }
    [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
  }
  let endTime = performance.now();
  return {
    sortedArray: arr,
    iterations,
    time: (endTime - startTime).toFixed(3),
  };
}

// 3.Insertion Sort
function insertionSort(arr) {
  let iterations = 0;
  let startTime = performance.now();

  for (let i = 1; i < arr.length; i++) {
    let key = arr[i];
    let j = i - 1;

    while (j >= 0 && arr[j] > key) {
      iterations++;
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }

  let endTime = performance.now();
  return {
    sortedArray: arr,
    iterations,
    time: (endTime - startTime).toFixed(3),
  };
}

// 4. Quick sort
function quickSort(
  arr,
  left = 0,
  right = arr.length - 1,
  counter = { iterations: 0 }
) {
  let startTime = performance.now();

  if (left < right) {
    let pivotIndex = partition(arr, left, right, counter);
    quickSort(arr, left, pivotIndex - 1, counter);
    quickSort(arr, pivotIndex + 1, right, counter);
  }
  let endTime = performance.now();
  return {
    sortedArray: arr,
    iterations: counter.iterations,
    time: (endTime - startTime).toFixed(3),
  };
}

function partition(arr, left, right, counter) {
  let pivot = arr[right];
  let i = left;

  for (let j = left; j < right; j++) {
    counter.iterations++;
    if (arr[j] < pivot) {
      [arr[i], arr[j]] = [arr[j], arr[i]];
      i++;
    }
  }
  [arr[i], arr[right]] = [arr[right], arr[i]];
  return i;
}

// 5.Merge Sort
function mergeSort(arr) {
  let iterations = { count: 0 };
  let startTime = performance.now();
  let sortedArray = mergeSortHelper(arr, iterations);
  let endTime = performance.now();

  return {
    sortedArray,
    iterations: iterations.count,
    time: (endTime - startTime).toFixed(3),
  };
}

function mergeSortHelper(arr, iterations) {
  if (arr.length <= 1) return arr;

  let mid = Math.floor(arr.length / 2);
  let left = mergeSortHelper(arr.slice(0, mid), iterations);
  let right = mergeSortHelper(arr.slice(mid), iterations);

  return merge(left, right, iterations);
}

function merge(left, right, iterations) {
  let sortedArr = [];

  while (left.length && right.length) {
    iterations.count++;

    if (left[0] < right[0]) {
      sortedArr.push(left.shift());
    } else {
      sortedArr.push(right.shift());
    }
  }

  return [...sortedArr, ...left, ...right];
}

// Generating a random array of 1000 elements
function generateRandomArray(size, min = 1, max = 10000) {
  return Array.from(
    { length: size },
    () => Math.floor(Math.random() * (max - min + 1)) + min
  );
}

document.getElementById("sortButton").addEventListener("click", () => {
  const array = generateRandomArray(1000);
  const sortMethod = document.getElementById("sortMethod").value;

  let result;
  if (sortMethod === "bubble") {
    result = bubbleSort([...array]);
  } else if (sortMethod === "selection") {
    result = selectionSort([...array]);
  } else if (sortMethod === "insertion") {
    result = insertionSort([...array]);
  } else if (sortMethod === "quick") {
    result = quickSort([...array]);
  } else if (sortMethod === "merge") {
    result = mergeSort([...array]);
  }

  document.getElementById("results").innerHTML = `
        <p><strong>Отсортированный массив:</strong> ${result.sortedArray
          .slice(0, 50)
          .join(", ")} ...</p>
        <p><strong>Количество итераций:</strong> ${result.iterations}</p>
        <p><strong>Затраченное время:</strong> ${result.time} ms</p>
    `;
});

// Вывод:
// Самым быстрым методом сортировки является Quick Sort, но может работать медленно при неудачном выборе опорного элемента.
// На втором месте - Сортировка слиянием Merge Sort.
// Самая медленная - Bubble Sort, т.к. требует много проходов по массиву.
