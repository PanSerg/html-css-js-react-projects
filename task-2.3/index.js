// 1. Bubble Sort
function bubbleSort(arr) {
  let iterations = 0;
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - 1 - i; j++) {
      iterations++;
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }
  return { sortedArray: arr, iterations };
}

// 2. Selection Sort
function selectionSort(arr) {
  let iterations = 0;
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
  return { sortedArray: arr, iterations };
}

// 3.Insertion Sort
function insertionSort(arr) {
  let iterations = 0;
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
  return { sortedArray: arr, iterations };
}

// 4. Quick sort
function quickSort(
  arr,
  left = 0,
  right = arr.length - 1,
  counter = { iterations: 0 }
) {
  if (left < right) {
    let pivotIndex = partition(arr, left, right, counter);
    quickSort(arr, left, pivotIndex - 1, counter);
    quickSort(arr, pivotIndex + 1, right, counter);
  }
  return { sortedArray: arr, iterations: counter.iterations };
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
  function mergeSortHelper(arr) {
    if (arr.length <= 1) return arr;
    let mid = Math.floor(arr.length / 2);
    let left = mergeSortHelper(arr.slice(0, mid));
    let right = mergeSortHelper(arr.slice(mid));
    return merge(left, right);
  }

  function merge(left, right) {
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

  return { sortedArray: mergeSortHelper(arr), iterations: iterations.count };
}

// Generating a random array of 1000 elements
function generateRandomArray() {
  const size = Math.floor(Math.random() * (1200 - 800 + 1)) + 800;
  return Array.from({ length: size }, () => Math.floor(Math.random() * 10000));
}

function measureSort(sortFunction, arr) {
  const copy = [...arr];
  const startTime = performance.now();
  const result = sortFunction(copy);
  const endTime = performance.now();

  return {
    sortedArray: result.sortedArray,
    iterations: result.iterations,
    time: (endTime - startTime).toFixed(3) + " ms",
  };
}

document.getElementById("sortButton").addEventListener("click", () => {
  const array = generateRandomArray();

  const results = [
    { name: "Пузырьковая", result: measureSort(bubbleSort, array) },
    { name: "Выбором", result: measureSort(selectionSort, array) },
    { name: "Вставками", result: measureSort(insertionSort, array) },
    { name: "Быстрая", result: measureSort(quickSort, array) },
    { name: "Слиянием", result: measureSort(mergeSort, array) },
  ];

  // The faster function
  const fastest = results.reduce((min, curr) =>
    parseFloat(curr.result.time) < parseFloat(min.result.time) ? curr : min
  );

  document.getElementById("results").innerHTML = `
        <h2>Результаты сортировок</h2>
        <p><strong>Размер массива:</strong> ${array.length} элементов</p>
        <ul>
            ${results
              .map(
                (r) => `
                <li><strong>${r.name}:</strong> 
                    ${r.result.time}, 
                    ${r.result.iterations} итераций
                </li>
            `
              )
              .join("")}
        </ul>
        <p><strong> Самая быстрая сортировка:</strong> ${fastest.name} (${
    fastest.result.time
  })</p>
    `;
});

// После нескольких тестов самые быстрые алгоритмы: 1. Быстрая функция. 2 Функция слиянием.
